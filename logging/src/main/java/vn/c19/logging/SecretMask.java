package vn.c19.logging;

import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Lưới an toàn cho token, mật khẩu và khóa API. Không nhận ra được lời giảng hay prompt: hai thứ đó
 * phải bọc trong {@code vn.c19.core.model.Sensitive}.
 */
final class SecretMask {

    private static final String REPLACEMENT = "***";
    private static final int MIN_SECRET_LENGTH = 8;
    private static final Pattern SECRET_VARIABLE = Pattern.compile("TOKEN|SECRET|PASSWORD|API_KEY|ACCESS_KEY");

    // Nhãn rồi giá trị: token=x, "password":"x", api_key: x, Authorization: Bearer x.
    // Dấu nháy có thể đã bị thoát thành \" trong đầu ra JSON; giá trị dừng trước \ để JSON còn hợp lệ.
    private static final Pattern LABELLED = Pattern.compile(
            "(?i)((?:token|password|passwd|secret|api[-_]?key|access[-_]?key|authorization)(?:\\\\?[\"'])?"
                    + "\\s*[=:]\\s*(?:\\\\?[\"'])?(?:bearer\\s+)?)[^\\s\"'\\\\,;&}\\]]+");

    // Khóa nhận ra được mà không cần nhãn: Bearer, JWT, khóa Google, khóa sk-
    private static final Pattern BARE = Pattern.compile(
            "(?i:bearer)\\s+[A-Za-z0-9._~+/=-]{8,}|eyJ[\\w-]+\\.[\\w-]+\\.[\\w-]+|AIza[\\w-]{30,}|\\bsk-[\\w-]{16,}");

    private final List<String> values;

    private SecretMask(List<String> values) {
        this.values = values;
    }

    static SecretMask fromEnvironment(Map<String, String> environment) {
        return new SecretMask(environment.entrySet().stream()
                .filter(e -> SECRET_VARIABLE.matcher(e.getKey()).find())
                .map(Map.Entry::getValue)
                .filter(value -> value.length() >= MIN_SECRET_LENGTH)
                .toList());
    }

    String apply(String line) {
        for (String value : values) {
            line = line.replace(value, REPLACEMENT);
        }
        line = LABELLED.matcher(line).replaceAll("$1" + REPLACEMENT);
        return BARE.matcher(line).replaceAll(REPLACEMENT);
    }
}
