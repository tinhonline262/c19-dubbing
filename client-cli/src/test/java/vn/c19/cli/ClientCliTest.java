package vn.c19.cli;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.OutputStream;
import java.io.PrintStream;
import org.junit.jupiter.api.Test;

class ClientCliTest {

    @Test
    void chuaCoLenhThiKhongBaoThanhCong() {
        assertEquals(2, ClientCli.run(new PrintStream(OutputStream.nullOutputStream())));
    }
}
