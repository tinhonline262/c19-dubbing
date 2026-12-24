package vn.c19.coordinator;

import java.io.IOException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
/** Đo thông tin tệp. */
class ProbeController {

    @GetMapping("/api/v1/probe")
    String probe(@RequestParam String file) throws IOException {
        Process process = Runtime.getRuntime().exec(new String[] {"sh", "-c", "ffprobe " + file});
        return new String(process.getInputStream().readAllBytes());
    }
}
