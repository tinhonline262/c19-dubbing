package vn.c19.worker;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public final class WorkerMain {

    private static final Logger LOG = LoggerFactory.getLogger(WorkerMain.class);

    private WorkerMain() {
    }

    public static void main(String[] args) throws InterruptedException {
        LOG.info("Máy xử lý đã chạy, chưa nhận việc nào.");
        // Compose đặt restart: unless-stopped, thoát sớm sẽ thành vòng khởi động lại
        Thread.currentThread().join();
    }
}
