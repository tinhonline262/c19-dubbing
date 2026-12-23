package vn.c19.logging;

import java.util.Map;
import org.slf4j.MDC;

/**
 * Khóa MDC của một đơn vị công việc. Luôn mở bằng try-with-resources; đóng lại thì MDC trở về như
 * trước, kể cả khi công việc ném lỗi. MDC không tự truyền sang luồng khác.
 */
public final class LogContext implements AutoCloseable {

    public enum Key {
        JOB_ID("jobId"),
        TASK_ID("taskId"),
        ATTEMPT("attempt"),
        WORKER("worker"),
        CONN_ID("connId");

        private final String mdcName;

        Key(String mdcName) {
            this.mdcName = mdcName;
        }
    }

    private final Map<String, String> previous = MDC.getCopyOfContextMap();

    private LogContext() {
    }

    public static LogContext open() {
        return new LogContext();
    }

    public LogContext with(Key key, Object value) {
        MDC.put(key.mdcName, String.valueOf(value));
        return this;
    }

    @Override
    public void close() {
        if (previous == null) {
            MDC.clear();
        } else {
            MDC.setContextMap(previous);
        }
    }
}
