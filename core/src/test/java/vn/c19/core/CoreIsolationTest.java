package vn.c19.core;

import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import org.junit.jupiter.api.Test;

/** Hiến chương XII: core chỉ là Java thuần. */
class CoreIsolationTest {

    @Test
    void forbiddenLibrariesAreNotOnClasspath() {
        for (String type : List.of("org.springframework.core.SpringVersion", "io.netty.channel.Channel")) {
            assertThrows(ClassNotFoundException.class, () -> Class.forName(type), type);
        }
    }
}
