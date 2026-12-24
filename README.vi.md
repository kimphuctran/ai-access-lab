# Trí nhớ và khả năng truy cập chức năng

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Máy phân loại nhớ quyết định hay tính lại?

Hai máy đọc cùng hai ký hiệu trên một kiện hàng. Một máy lưu làn đích. Máy kia lưu cả hai ký hiệu và tính làn khi có yêu cầu. Xóa một số quyết định đã lưu rồi so sánh câu trả lời sau một khoảng trễ.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-access-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-access-lab/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Unconscious Processing and Conscious Access in Artificial Intelligence: Memory, reasoning and social interaction*  
Kim Phuc Tran · **Đang phản biện**

[![Chọn đúng làn sau một khoảng trễ](preview.webp)](https://kimphuctran.github.io/ai-access-lab/?lang=vi)

### Bối cảnh nghiên cứu

Năm **2019**, Kim Phuc Tran cùng cộng sự nghiên cứu [phát hiện bất thường trong chuỗi cung ứng](https://www.sciencedirect.com/science/article/pii/S240589631931554X) bằng mô hình chuỗi. Khi hai hệ thống trả lời giống nhau, quan sát nào cho phép phân biệt truy xuất từ bộ nhớ với tính toán lại?

## Thí nghiệm đầu tiên

Bắt đầu với “Kết quả trùng nhau”. Tăng xác suất xóa thêm lên 50% và so sánh hai đường. Ở “Giao điểm”, tìm bước nguyên đầu tiên mà việc lưu làn có lợi hơn.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Truy xuất | Tính lại | Chênh lệch độ chính xác | Diễn giải |
|---|---:|---:|---:|---|
| Xóa quyết định | 38.08% | 51.15% | -13.08 điểm % | Với độ trễ này, tính lại chính xác hơn. |
| Kết quả trùng nhau | 51.15% | 51.15% | 0.00 điểm % | Hai máy cho kết quả ngang nhau ở mọi độ trễ. |
| Giao điểm | 50.10% | 32.71% | +17.40 điểm % | Với độ trễ này, truy xuất chính xác hơn. |

Tính lại cao hơn 13.08 điểm phần trăm. Làn còn lưu trong 17.43% số lần thử, cả hai ký hiệu còn lưu trong 34.87%. Khi mất dữ liệu, máy vẫn có thể đoán đúng.

## Câu hỏi nghiên cứu và giả định

Câu trả lời đúng chưa cho biết thông tin có sẵn từ lúc nào. Với các giả định rõ ràng về bộ nhớ, bài tập thử phân biệt truy xuất với tính lại bằng một can thiệp có chọn lọc.

```text
Stored survival = (1 − e)(1 − s)ᵗ    ·    Both marks survive = (1 − r)²ᵗ    ·    Accuracy = 25% + 75% × survival
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Độ trễ truy xuất | 0–15 bước | 5 bước |
| Xác suất mất làn mỗi bước | 0–30 % | 19 % |
| Xác suất mất mỗi ký hiệu mỗi bước | 0–25 % | 10 % |
| Xóa thêm thông tin làn | 0–100 % | 50 % |

Hai ký hiệu là các chữ số độc lập, đồng xác suất từ 0 đến 3. Lấy tổng chia 4, số dư là làn đích. Mỗi bước, xác suất mất làn là s hoặc mất từng ký hiệu là r, độc lập nhau. Trước khi truy xuất, một lần xóa bổ sung với xác suất e chỉ tác động đến làn đã lưu, kể cả khi độ trễ bằng 0.

Thông tin nguyên vẹn cho làn đúng. Thiếu một ký hiệu thì bốn làn có xác suất như nhau, nên khi mất thông tin thiết yếu cả hai máy đều đoán ngẫu nhiên với xác suất bằng nhau. Đây là xác suất chính xác cho tác vụ giả định. Kết quả phụ thuộc vào xóa chọn lọc và không kiểm định ý thức chủ quan.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
