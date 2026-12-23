package vn.c19.core.model;

/** Lời giảng, prompt hay khóa: giá trị không được lọt vào log hay thông báo lỗi. */
public record Sensitive(String value) {

    @Override
    public String toString() {
        return "***";
    }
}
