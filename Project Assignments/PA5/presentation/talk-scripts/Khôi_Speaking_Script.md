# PhysiX · Khôi

29 December 2026 · Group 04 · SCRUM-32 v0.13 · 15 minutes including the demo.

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

I set the acceptance criteria. Huy built the controls and Bảo checked the physics. Linh found that repeating the wrong angle could unlock Open Lab. Phúc fixed the rule. We tested both angles again and kept the original result for comparison.

## Slide 6 — Use-case overview

**Khôi · 02:25–03:00**

**Thao tác** — Chỉ từ Library đến Guided. Nhấn vào Retry rồi chuyển cho Phúc.

**Say**

Here’s one use case. A student chooses a lab, reads the objective, takes a measurement, and reviews the result. What if they stop the timer too late? They should be able to retry without losing earlier readings. That gave us a clear acceptance check. We can compare the table before and after a retry. Phúc will show how the design supports that.

## Slide 17 — Quality requirements

**Khôi · 14:00–14:35**

**Thao tác** — Nêu quy tắc đổi ngôn ngữ. Phân biệt duyệt phạm vi 264 ca với quyết định nghiệm thu.

**Say**

For usability, we lock the language selector while the pendulum timer is running. After Stop, students can switch languages and keep their reading. For reliability, they should also get their work back after a refresh. I approved the scope of 264 tests. The data loss Linh described is one reason we kept release acceptance open.

## Slide 18 — Results and lessons learned

**Khôi · 14:35–15:00**

**Thao tác** — Kết ở slide 18. Chỉ mở slide 19–20 khi có câu hỏi phù hợp.

**Say**

Back to our first question. Two students can get different results because they timed the motion differently. PhysiX helps them repeat the experiment and compare readings. Our job is to make sure they can trust that comparison. Thank you. We’re happy to take questions.

## Slide 20 — Q&A · From requirement to test

**Khôi · Q&A**

**Thao tác** — Khôi • Nếu được hỏi về truy vết, nêu yêu cầu, mốc 50 và 51, kết quả và quyết định. Đây là kiểm tra cục bộ.

**Say**

Students should recover every reading the app accepts. We tested that rule at the limit. After save fifty, six Guided rows and fifty Open rows came back. After save fifty-one, both tables were empty. The local report records that failure. I would ask Phúc and Linh to repeat the check on the deployed build before signing off.
