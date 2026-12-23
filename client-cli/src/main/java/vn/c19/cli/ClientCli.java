package vn.c19.cli;

import java.io.PrintStream;

public final class ClientCli {

    private ClientCli() {
    }

    public static void main(String[] args) {
        System.exit(run(System.err));
    }

    static int run(PrintStream err) {
        err.println("client-cli: chưa có lệnh nào, xem docs/phases.md.");
        return 2;
    }
}
