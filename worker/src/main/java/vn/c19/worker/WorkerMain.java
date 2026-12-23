package vn.c19.worker;

public final class WorkerMain {

    private static final System.Logger LOG = System.getLogger(WorkerMain.class.getName());

    private WorkerMain() {
    }

    public static void main(String[] args) throws InterruptedException {
        LOG.log(System.Logger.Level.INFO, "Máy xử lý đã chạy, chưa nhận việc nào.");
        // Compose đặt restart: unless-stopped, thoát sớm sẽ thành vòng khởi động lại
        Thread.currentThread().join();
    }
}
