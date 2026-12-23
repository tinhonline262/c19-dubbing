package vn.c19.loadtest;

import java.io.PrintStream;

public final class LoadTest {

    private LoadTest() {
    }

    public static void main(String[] args) {
        System.exit(run(System.err));
    }

    static int run(PrintStream err) {
        err.println("loadtest: chưa có lệnh nào, xem docs/phases.md.");
        return 2;
    }
}
