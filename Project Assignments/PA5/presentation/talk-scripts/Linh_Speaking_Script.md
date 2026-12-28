# PhysiX · Linh

29 December 2026 · Group 04 · 15 minutes including the demo.

Speak the English paragraphs. Follow the Vietnamese cues silently. Use slides 19–20 only for questions. Times are rehearsal targets.

[Speaker order](README.md)

## Slide 13 — Contextual AI assistant

**Linh · 11:00–11:45**

**Thao tác** — Hỏi trực tiếp trong lab. Chờ tối đa 8 giây. Chỉ dùng câu dự phòng khi dịch vụ lỗi. Tránh bấm Apply khi chưa xem thay đổi.

**Say**

I’ll ask the assistant, “What should I check before I record this reading?” It receives the current experiment and step. Let’s compare its advice with what we see on screen.

If it suggests changing a setting, I can review the suggestion first. The lab still checks whether the change is allowed. Students can also follow the built-in guide.

**Chỉ dùng nếu AI không phản hồi**

The live service isn’t responding right now. I’ll open the built-in guide so we can continue the experiment.

## Slide 14 — Test plan

**Linh · 11:45–12:25**

**Thao tác** — Trở về PDF. Phân biệt môi trường chạy cục bộ và hai lượt kiểm tra bản triển khai.

**Say**

We started with two questions. Does the calculation work for normal inputs, limits, and invalid values? We used Vitest and Node’s test runner for that. Can a student retry a measurement and reload the page? We used Playwright to follow those steps in Chromium on Linux. We also repeated two Pendulum checks on the deployed app in Edge on Windows.

## Slide 15 — Test results

**Linh · 12:25–13:05**

**Thao tác** — Chỉ cột trái rồi cột phải. 59 ca cần kiểm tra lại nằm trong 224 ca đã chạy. Không cộng hai cột.

**Say**

Of the 264 cases, 186 passed, 38 failed and 40 were blocked. We recorded 20 findings. Some need clearer requirements. We also need to repeat 59 checks on Windows.

Separately, our automated tests covered 40 of 43 features, including failures. Our ten agents ran 455 unit tests. All passed. In the browser, 41 tests passed and one was skipped. Five more checks used a simulated AI service.

## Slide 16 — Code coverage

**Linh · 13:05–14:00**

**Thao tác** — Đọc hai tỷ lệ statement coverage. Minh họa hai lượt cuối 10° → 10° và 10° → 5°. Chuyển cho Khôi.

**Say**

Our unit tests reached 92.02 percent of statements across the app and backend. Our system tests reached 84.56 percent of browser statements. Both exceeded our target of 80 percent.

Coverage tells us which code ran. We still need to check what the student can do. For example, the last Pendulum comparison required a change from ten degrees to five. Repeating ten degrees also unlocked Open Lab. After the fix, we tested both paths on the deployed app. The repeated angle was rejected, and the correct change worked. Khôi will close with what we learned.

## Slide 19 — Appendix · Coverage metrics

**Linh · Q&A**

**Thao tác** — Linh • Chỉ mở khi được hỏi về coverage. Dùng mốc 27/12 cho 40/43.

**Say**

Statement coverage tells us which instructions ran. Branch coverage asks whether we tried different outcomes of a decision. On December 27, automated tests exercised 40 of 43 features. A failed check still counts as exercising a feature. The five simulated AI checks tell us nothing about the live provider’s availability.
