package vn.c19.logging;

import static java.nio.charset.StandardCharsets.UTF_8;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ch.qos.logback.classic.LoggerContext;
import ch.qos.logback.classic.joran.JoranConfigurator;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.List;
import java.util.function.Consumer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.slf4j.Logger;
import vn.c19.core.model.Sensitive;

class LogOutputTest {

    private static final List<String> SECRETS = List.of(
            "fake-aaaa-1111", "fake-bbbb-2222", "fake-cccc-3333", "fake-dddd-4444",
            "eyJhbGciOi.eyJzdWIiOi.c2lnbmF0dXJl", "fake-worker-token-0123456789", "insideStackTrace7");

    @AfterEach
    void clearSettings() {
        System.clearProperty("LOG_FORMAT");
        System.clearProperty("LOG_LEVEL");
    }

    @ParameterizedTest
    @ValueSource(strings = {"text", "json"})
    void secretsNeverReachOutput(String format) throws Exception {
        String output = capture(format, "INFO", log -> {
            log.info("token={} password: {}", "fake-aaaa-1111", "fake-bbbb-2222");
            log.info("{\"api_key\":\"fake-cccc-3333\"}");
            log.info("Authorization: Bearer fake-dddd-4444");
            log.info("got {}", "eyJhbGciOi.eyJzdWIiOi.c2lnbmF0dXJl");
            log.info("worker sent {}", "fake-worker-token-0123456789");
            log.error("call failed", new IllegalStateException("secret=insideStackTrace7"));
        });

        for (String secret : SECRETS) {
            assertFalse(output.contains(secret), secret + " lọt ra: " + output);
        }
        assertTrue(output.contains("***"), output);
        if (format.equals("json")) {
            var mapper = new ObjectMapper();
            for (String line : output.strip().split("\n")) {
                assertTrue(mapper.readTree(line).isObject(), line);
            }
        }
    }

    /** Logback đổ toàn bộ trạng thái nội bộ ra stdout khi có cảnh báo, làm hỏng JSON. */
    @ParameterizedTest
    @ValueSource(strings = {"text", "json", "JSON"})
    void validSettingsRaiseNoWarning(String format) {
        String output = capture(format, "INFO", log -> log.info("ready"));

        assertFalse(output.contains("|-"), output);
        assertEquals(format.equalsIgnoreCase("json"), output.startsWith("{"), output);
    }

    @Test
    void unknownFormatFallsBackToText() {
        String output = capture("xml", "INFO", log -> log.info("still logged"));

        assertTrue(output.contains("test [] still logged"), output);
    }

    @Test
    void sensitiveTextIsNotPrinted() {
        record Utterance(String id, Sensitive text) {
        }

        String output = capture("text", "INFO",
                log -> log.info("got {}", new Utterance("u1", new Sensitive("hôm nay ta học mạng máy tính"))));

        assertTrue(output.contains("u1"), output);
        assertFalse(output.contains("mạng máy tính"), output);
    }

    @Test
    void jsonLineCarriesContextKeys() throws Exception {
        String output = capture("json", "INFO", log -> {
            try (var context = LogContext.open()
                    .with(LogContext.Key.JOB_ID, "j1")
                    .with(LogContext.Key.ATTEMPT, 2)) {
                log.info("leased");
            }
        });

        var line = new ObjectMapper().readTree(output);
        assertEquals("j1", line.at("/mdc/jobId").asText());
        assertEquals("2", line.at("/mdc/attempt").asText());
        assertEquals("leased", line.get("formattedMessage").asText());
    }

    @Test
    void levelSettingDropsLowerLevels() {
        String output = capture("text", "WARN", log -> {
            log.info("quiet");
            log.warn("loud");
        });

        assertFalse(output.contains("quiet"), output);
        assertTrue(output.contains("loud"), output);
    }

    @Test
    void systemLoggerIsRoutedAndMasked() {
        String output = captureStandardOut(() -> System.getLogger("vn.c19.core.sample")
                .log(System.Logger.Level.INFO, "token=fromSystemLogger42"));

        assertTrue(output.contains("vn.c19.core.sample"), output);
        assertFalse(output.contains("fromSystemLogger42"), output);
    }

    /** Nạp logback.xml thật vào một ngữ cảnh riêng với LOG_FORMAT và LOG_LEVEL cho trước. */
    private static String capture(String format, String level, Consumer<Logger> work) {
        System.setProperty("LOG_FORMAT", format);
        System.setProperty("LOG_LEVEL", level);
        return captureStandardOut(() -> {
            var context = new LoggerContext();
            context.setMDCAdapter(org.slf4j.MDC.getMDCAdapter());
            var configurator = new JoranConfigurator();
            configurator.setContext(context);
            try {
                configurator.doConfigure(LogOutputTest.class.getResource("/logback.xml"));
                // Cùng điều kiện Logback dùng để tự in trạng thái khi khởi động
                new ch.qos.logback.core.util.StatusPrinter2().printInCaseOfErrorsOrWarnings(context);
                work.accept(context.getLogger("test"));
            } catch (ch.qos.logback.core.joran.spi.JoranException e) {
                throw new AssertionError(e);
            } finally {
                context.stop();
            }
        });
    }

    private static String captureStandardOut(Runnable work) {
        var original = System.out;
        var buffer = new ByteArrayOutputStream();
        System.setOut(new PrintStream(buffer, true, UTF_8));
        try {
            work.run();
        } finally {
            System.setOut(original);
        }
        return buffer.toString(UTF_8);
    }
}
