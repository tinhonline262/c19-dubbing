package vn.c19.worker;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import org.junit.jupiter.api.Test;

class WorkerMainTest {

    @Test
    void keepsRunningUntilInterrupted() throws InterruptedException {
        var worker = Thread.ofPlatform().daemon().start(() -> {
            try {
                WorkerMain.main(new String[0]);
            } catch (InterruptedException stopped) {
                Thread.currentThread().interrupt();
            }
        });

        assertFalse(worker.join(Duration.ofMillis(200)), "máy xử lý tự thoát");
        worker.interrupt();
        assertTrue(worker.join(Duration.ofSeconds(5)), "máy xử lý không dừng khi được yêu cầu");
    }
}
