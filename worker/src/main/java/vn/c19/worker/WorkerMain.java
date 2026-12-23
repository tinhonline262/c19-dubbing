package vn.c19.worker;

public final class WorkerMain {

    private WorkerMain() {
    }

    public static void main(String[] args) throws InterruptedException {
        System.out.println("Máy xử lý đã chạy, chưa nhận việc nào.");
        // Compose đặt restart: unless-stopped, thoát sớm sẽ thành vòng khởi động lại
        Thread.currentThread().join();
    }
}
