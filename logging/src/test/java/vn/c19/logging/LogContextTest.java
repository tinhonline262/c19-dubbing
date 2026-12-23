package vn.c19.logging;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;
import org.slf4j.MDC;

class LogContextTest {

    @Test
    void keysAreRemovedWhenWorkThrows() {
        assertThrows(IllegalStateException.class, () -> {
            try (var context = LogContext.open().with(LogContext.Key.TASK_ID, "t1")) {
                throw new IllegalStateException("boom");
            }
        });

        assertNull(MDC.get("taskId"));
    }

    @Test
    void nestedScopeRestoresOuterValues() {
        try (var outer = LogContext.open().with(LogContext.Key.CONN_ID, "c1")) {
            try (var inner = LogContext.open()
                    .with(LogContext.Key.CONN_ID, "c2")
                    .with(LogContext.Key.WORKER, "laptop-2")) {
                assertEquals("c2", MDC.get("connId"));
            }
            assertEquals("c1", MDC.get("connId"));
            assertNull(MDC.get("worker"));
        }
        assertNull(MDC.get("connId"));
    }
}
