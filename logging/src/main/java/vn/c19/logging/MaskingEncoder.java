package vn.c19.logging;

import static java.nio.charset.StandardCharsets.UTF_8;

import ch.qos.logback.classic.encoder.JsonEncoder;
import ch.qos.logback.classic.encoder.PatternLayoutEncoder;
import ch.qos.logback.classic.spi.ILoggingEvent;
import ch.qos.logback.core.encoder.Encoder;
import ch.qos.logback.core.encoder.EncoderBase;

/**
 * In chữ hoặc JSON theo {@code format}, rồi che khóa trên toàn bộ dòng đã định dạng: thông báo, MDC
 * và cả stack trace.
 */
public final class MaskingEncoder extends EncoderBase<ILoggingEvent> {

    private static final String TEXT_PATTERN =
            "%d{yyyy-MM-dd'T'HH:mm:ss.SSSXXX} %-5level [%thread] %logger{36} [%X] %msg%n";

    private final SecretMask mask = SecretMask.fromEnvironment(System.getenv());
    private String format = "text";
    private Encoder<ILoggingEvent> delegate;

    public void setFormat(String format) {
        this.format = format;
    }

    @Override
    public void start() {
        boolean json = format.equalsIgnoreCase("json");
        if (!json && !format.equalsIgnoreCase("text")) {
            addWarn("LOG_FORMAT không hợp lệ: " + format + ", dùng text");
        }
        delegate = json ? jsonEncoder() : textEncoder();
        delegate.start();
        super.start();
    }

    private Encoder<ILoggingEvent> textEncoder() {
        var encoder = new PatternLayoutEncoder();
        encoder.setContext(getContext());
        encoder.setPattern(TEXT_PATTERN);
        encoder.setCharset(UTF_8);
        return encoder;
    }

    private Encoder<ILoggingEvent> jsonEncoder() {
        var encoder = new JsonEncoder();
        encoder.setContext(getContext());
        encoder.setWithFormattedMessage(true);
        encoder.setWithMessage(false);
        encoder.setWithArguments(false);
        encoder.setWithContext(false);
        encoder.setWithSequenceNumber(false);
        encoder.setWithNanoseconds(false);
        return encoder;
    }

    @Override
    public byte[] headerBytes() {
        return delegate.headerBytes();
    }

    @Override
    public byte[] encode(ILoggingEvent event) {
        return mask.apply(new String(delegate.encode(event), UTF_8)).getBytes(UTF_8);
    }

    @Override
    public byte[] footerBytes() {
        return delegate.footerBytes();
    }
}
