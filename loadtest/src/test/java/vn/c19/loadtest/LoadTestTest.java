package vn.c19.loadtest;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.OutputStream;
import java.io.PrintStream;
import org.junit.jupiter.api.Test;

class LoadTestTest {

    @Test
    void chuaCoLenhThiKhongBaoThanhCong() {
        assertEquals(2, LoadTest.run(new PrintStream(OutputStream.nullOutputStream())));
    }
}
