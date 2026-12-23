package vn.c19.protocol;

import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import org.junit.jupiter.api.Test;

/** Hiến chương II: protocol không phụ thuộc Spring. */
class ProtocolIsolationTest {

    @Test
    void forbiddenLibrariesAreNotOnClasspath() {
        for (String type : List.of("org.springframework.core.SpringVersion", "io.netty.channel.Channel")) {
            assertThrows(ClassNotFoundException.class, () -> Class.forName(type), type);
        }
    }
}
