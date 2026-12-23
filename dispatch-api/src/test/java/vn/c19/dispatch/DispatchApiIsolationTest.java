package vn.c19.dispatch;

import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import org.junit.jupiter.api.Test;

/** Máy xử lý dùng module này nên nó không được kéo Spring theo. */
class DispatchApiIsolationTest {

    @Test
    void forbiddenLibrariesAreNotOnClasspath() {
        for (String type : List.of("org.springframework.core.SpringVersion")) {
            assertThrows(ClassNotFoundException.class, () -> Class.forName(type), type);
        }
    }
}
