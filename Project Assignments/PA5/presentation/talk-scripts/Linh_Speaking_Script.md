# PhysiX · Linh

29 December 2026 · Group 04 · SCRUM-32 v0.13 · 15 minutes including the demo.

Speak the English paragraphs. Follow the Vietnamese cues silently. Use slides 19–20 only for questions. Times are rehearsal targets.

[Speaker order](README.md)

## Slide 13 — Contextual AI assistant

**Linh · 11:00–11:45**

**Thao tác** — Hỏi theo trạng thái thật của mạch. Chờ tối đa 8 giây. Nếu AI lỗi, mở hướng dẫn có sẵn. Chỉ bấm Apply sau khi kiểm tra.

**Say**

I’ll ask the assistant, “What should I check before I record this reading?” It receives the current experiment and step. Let’s compare its advice with what we see on screen.

I can review a suggested change before applying it. The lab checks the change again. We also test the information we send. For example, the assistant needs the cycle count the student actually chose.

**Chỉ dùng nếu AI không phản hồi**

The live service isn’t responding right now. I’ll open the built-in guide so we can continue the experiment.

## Slide 14 — Test plan

**Linh · 11:45–12:25**

**Thao tác** — Trở về PDF. Phân biệt môi trường chạy cục bộ và hai lượt kiểm tra bản triển khai.

**Say**

Our ten agents generate unit tests for calculations and input limits. We used Playwright to follow student actions in Chromium on Linux. We also checked the angle fix on the deployed app in Edge on Windows. Our automated tests exercised forty of forty-three features. That includes features where a check failed.

## Slide 15 — Test results

**Linh · 12:25–13:05**

**Thao tác** — Chỉ cột trái là kết quả gốc, cột phải là lần thử lại riêng trong v0.13. Không cộng hai lần chạy.

**Say**

We selected 264 cases. We ran 224 locally. Of those, 186 passed and 38 failed. The other 40 were blocked. We grouped the failures into 20 findings.

In a separate retest, both angle checks passed. But after the fifty-first Open Lab save, reloading the page cleared both tables. We kept those findings separate from the original counts.

## Slide 16 — Code coverage

**Linh · 13:05–14:00**

**Thao tác** — Chỉ hai tỷ lệ trên c185b8e. Dùng ví dụ 50 và 51 của lần thử cục bộ sau đó. Chuyển cho Khôi lúc 14:00.

**Say**

Our unit tests reached 92.02 percent of statements across the app and backend. Our system tests reached 84.56 percent of browser statements. Both exceeded our target of 80 percent.

How could we still lose data? A test can reach the save function without checking what happens after a reload. So we tested the boundary. After fifty saves, all the readings came back. After one more save, both tables were empty, but Open Lab was still unlocked. We need to check the data and the access rule separately. Khôi will explain what that means for our decision.

## Slide 19 — Appendix · Coverage metrics

**Linh · Q&A**

**Thao tác** — Linh • Chỉ mở khi được hỏi về coverage. Dùng mốc 27/12 cho 40/43.

**Say**

Statement coverage tells us which instructions ran. Branch coverage asks which outcomes we tried. Our automated tests exercised 40 of 43 features, including features with failed checks. In the later local retest, 472 Vitest tests and 48 backend tests passed. Separate component checks found 19 failures. These runs answer different questions, so we keep their totals separate.
