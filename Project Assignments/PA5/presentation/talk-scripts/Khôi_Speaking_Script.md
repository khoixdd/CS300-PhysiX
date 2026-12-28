# PhysiX · Khôi

29 December 2026 · Group 04 · 15 minutes including the demo.

Speak the English paragraphs. Follow the Vietnamese cues silently. Use slides 19–20 only for questions. Times are rehearsal targets.

[Speaker order](README.md)

## Slide 1 — PhysiX

**Khôi · 00:00–00:20**

**Thao tác** — Mở slide bìa. Dừng một nhịp sau câu hỏi.

**Say**

If two students time the same pendulum and get different answers, how can they find out why? We’re Group Four. We built PhysiX so students can repeat an experiment and check their own measurements.

## Slide 2 — Users and product vision

**Khôi · 00:20–00:55**

**Thao tác** — Chỉ vào chuỗi thao tác cuối slide. Nhấn mạnh nhu cầu của học sinh.

**Say**

Imagine a Grade 11 student who knows the formula for a period but starts the stopwatch at the wrong moment. A formula alone won’t tell them what happened. In PhysiX, students can watch the motion, take a reading, and compare it with another trial. Teachers can use the same lab in a browser to show the class where the difference came from.

## Slide 3 — Project journey · PA1–PA5

**Khôi · 00:55–01:30**

**Thao tác** — Đi theo một ví dụ qua năm PA. Không đọc từng ô.

**Say**

Our first prototype helped us decide what a student should be able to do. In PA2, we wrote use cases, including what happens after a mistake. In PA3, we designed how the interface and the physics engine would work together. In PA4, we built the workflows and wrote test cases. In PA5, we automated checks and compared the results with our original requirements.

## Slide 4 — MVP scope

**Khôi · 01:30–02:00**

**Thao tác** — Chỉ hai thí nghiệm chạy được và điều kiện mở Open Lab.

**Say**

We chose two experiments for the MVP. In Simple Pendulum, students measure time. In Ohm’s Law, they build a circuit and measure voltage and current. Both start in Guided Lab. After completing the required steps, students can explore supported settings in Open Lab. They can use Vietnamese or English and start without an account.

## Slide 5 — Team roles and collaboration

**Khôi · 02:00–02:25**

**Thao tác** — Nêu ví dụ phối hợp trên Jira. Không đọc chức danh của cả nhóm.

**Say**

I set the acceptance criteria and reviewed the evidence. Huy built the controls, and Bảo checked the physics. Linh found that repeating an angle could unlock Open Lab too early. Phúc fixed the rule. We then checked both a correct and an incorrect attempt.

## Slide 6 — Use-case overview

**Khôi · 02:25–03:00**

**Thao tác** — Chỉ từ Library đến Guided. Nhấn vào Retry rồi chuyển cho Phúc.

**Say**

Here’s one use case. A student chooses a lab, reads the objective, takes a measurement, and reviews the result. What if they stop the timer too late? They should be able to retry without losing earlier readings. That gave us a clear acceptance check. We can compare the table before and after a retry. Phúc will show how the design supports that.

## Slide 17 — Quality requirements

**Khôi · 14:00–14:35**

**Thao tác** — Chỉ hàng ngôn ngữ và hàng mất kết nối AI. Nói rõ điều kiện cần kiểm tra.

**Say**

One quality requirement was to support both Vietnamese and English. But switching languages while timing a pendulum could interrupt the measurement. We agreed to lock the selector from Run until Stop. Our acceptance check is to switch after stopping and compare the readings. Another requirement was reliability. If the assistant is unavailable, students should still be able to finish the experiment.

## Slide 18 — Results and lessons learned

**Khôi · 14:35–15:00**

**Thao tác** — Kết ở slide 18. Chỉ mở slide 19–20 khi có câu hỏi phù hợp.

**Say**

PhysiX lets students run two experiments, compare their measurements, and explain the results. Remember our opening question? Even with correct calculations, a student can follow the wrong procedure. That’s why we tested the mistakes students might make, too. Thank you. We’re happy to take questions.

## Slide 20 — Q&A · From requirement to test

**Khôi · Q&A**

**Thao tác** — Khôi • Chỉ mở khi được hỏi về truy vết yêu cầu. Tách duyệt phạm vi khỏi nghiệm thu sản phẩm.

**Say**

We turned a requirement into an observable test. Confirm one reading, start another, and retry. The first row must stay unchanged. We separated temporary and confirmed data in the design, then checked the table after retry. I approved the scope of 264 cases. Final release acceptance is still open.
