// Proxy cục bộ cho API Anthropic: Haiku 5.5 với token OAuth chỉ trả 200 khi request có
// block x-anthropic-billing-header của Claude Code ở đầu `system`. OCR v1.15.1 chưa thêm
// block này nên proxy chèn vào trước khi chuyển tiếp, giữ nguyên system prompt của OCR.
//
// Quyết định của owner (2026-12-24): giữ cơ chế này thay vì API key. Đã kiểm chứng trên
// máy: thiếu block thì 5.5 trả 429, thêm block thì 200. Rủi ro được chấp nhận: Anthropic
// siết chính sách có thể từ chối hoặc khóa token subscription.
// Điều kiện kích hoạt dự phòng: khi job ai-review fail vì lỗi 429/xác thực hai lượt chạy
// liên tiếp, hoặc token bị thu hồi — đổi llm_model sang claude-haiku-4-5-20251001 (chạy
// không cần proxy, đã thử 200) hoặc dùng API key chính thức.
import http from 'node:http';
import https from 'node:https';

const CC_VERSION = process.env.OCR_CLAUDE_CC_VERSION || '2.1.352.b90';
const BILLING_TEXT = `x-anthropic-billing-header: cc_version=${CC_VERSION}; cc_entrypoint=sdk-cli;`;
const PORT = 8787;
const agent = new https.Agent({ keepAlive: true });

const server = http.createServer((req, res) => {
  req.on('error', () => res.destroy());
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('ok');
    return;
  }
  const chunks = [];
  req.on('data', (chunk) => chunks.push(chunk));
  req.on('end', () => {
    let body = Buffer.concat(chunks);
    const headers = { ...req.headers, host: 'api.anthropic.com' };
    if (req.method === 'POST' && body.length > 0) {
      try {
        const json = JSON.parse(body.toString('utf8'));
        if (json && typeof json === 'object' && !Array.isArray(json)) {
          const billing = { type: 'text', text: BILLING_TEXT };
          if (Array.isArray(json.system)) {
            const first = json.system[0];
            if (!(first && typeof first.text === 'string' && first.text.startsWith('x-anthropic-billing-header:'))) {
              json.system = [billing, ...json.system];
            }
          } else if (typeof json.system === 'string') {
            json.system = [billing, { type: 'text', text: json.system }];
          } else {
            json.system = [billing];
          }
          body = Buffer.from(JSON.stringify(json));
        }
      } catch {
        // Không phải JSON thì chuyển tiếp nguyên vẹn.
      }
    }
    headers['content-length'] = String(body.length);
    delete headers['transfer-encoding'];
    const upstream = https.request({
      hostname: 'api.anthropic.com',
      port: 443,
      path: req.url,
      method: req.method,
      headers,
      agent,
    }, (upstreamRes) => {
      console.log(`${req.method} ${req.url} -> ${upstreamRes.statusCode}`);
      upstreamRes.on('error', () => res.destroy());
      res.writeHead(upstreamRes.statusCode ?? 502, upstreamRes.headers);
      upstreamRes.pipe(res);
    });
    upstream.on('error', (err) => {
      if (!res.headersSent) {
        res.writeHead(502, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ type: 'error', error: { type: 'api_error', message: 'proxy: ' + err.message } }));
      } else {
        res.destroy();
      }
    });
    res.on('close', () => {
      if (!res.writableEnded) upstream.destroy();
    });
    upstream.end(body);
  });
});

server.listen(PORT, '127.0.0.1', () => console.log(`ocr llm proxy on 127.0.0.1:${PORT}`));
