# PhysiX · Team speaking script

29 December 2026 · Group 04 · 15 minutes including the demo.

Speak the English paragraphs. Follow the Vietnamese cues silently. Use slides 19–20 only for questions. Times are rehearsal targets.

| Speaker | Main slides | Time | Words |
| --- | --- | --- | --- |
| [Khôi](Khôi_Speaking_Script.md) | 1, 2, 3, 4, 5, 6, 17, 18 | 04:00 | 425 |
| [Phúc](Phúc_Speaking_Script.md) | 7, 8 | 02:30 | 245 |
| [Huy](Huy_Speaking_Script.md) | 9, 10 | 03:30 | 214 |
| [Bảo](Bảo_Speaking_Script.md) | 11, 12 | 02:00 | 205 |
| [Linh](Linh_Speaking_Script.md) | 13, 14, 15, 16 | 03:00 | 279 |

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

## Slide 7 — Application architecture

**Phúc · 03:00–04:30**

**Thao tác** — Lần theo mũi tên bên trái trước. Sau đó chỉ sang Worker và Gemini.

**Say**

Let’s follow one click. When a student confirms a reading, the React interface sends an action to our Zustand store. The store keeps track of the current step and which readings the student has accepted.

We built the browser app in TypeScript. The simulation core handles the physics and checks the circuit. Three.js draws the scene through React Three Fiber. The instruments and the table use the same calculated values. We also use session storage to recover confirmed work after a refresh in the same tab.

Now follow the second path. When a student asks for help, the browser sends the question and the current lab step to our backend. One Cloudflare Worker serves the app and handles the API. It calls Gemini and keeps the key on the server. The student must confirm a suggested change, and the lab checks it again before applying it.

## Slide 8 — Physics and recorded data

**Phúc · 04:30–05:30**

**Thao tác** — Chỉ cách tách tính toán và hiển thị. Báo Huy mở sẵn ứng dụng.

**Say**

Why separate the physics from the graphics? Think of two laptops drawing the same pendulum at different frame rates. We want them to use the same physics. Our solver advances in steps of one millisecond. The renderer draws the motion between those steps. We can test the solver without opening a 3D scene.

We also keep a temporary reading separate from confirmed data. Once a student accepts a trial, we save a snapshot of its values. Changing the length for the next trial should leave that earlier row intact. Huy will show you how that works in the lab.

## Slide 9 — Demo · Simple Pendulum

**Huy · 05:30–07:10**

**Thao tác** — Library → Pendulum → Guided. Chọn 0.50 m, 100 g, Run, kéo 10°. Bấm T ở lượt 0 và 10. Im lặng khi đếm. Chọn Next trial rồi đổi sang tab đã chuẩn bị.

**Say**

I’ll open Simple Pendulum and check the first target. I’ll set the length to half a meter and the mass to one hundred grams. Now I’ll release the bob from ten degrees.

I’ll start timing when it crosses the center from left to right. That’s zero. I’ll stop after ten complete cycles.

Here’s the reading. If I mistimed it, I could retry. I’ll choose Next trial to keep it.

I prepared this second session earlier. After six trials, I can confirm the measurements, compare the graphs, and answer the conclusion questions. Completing the activity unlocks Open Lab.

## Slide 10 — Demo · Ohm’s Law

**Huy · 07:10–09:00**

**Thao tác** — K mở, nguồn 0 V. Cho xem lỗi, sửa dây, Next → đóng K → Next → X → 2 V. Đọc số thực tế và đơn vị. Record trial → Confirm. Chuyển sang tab X/Y đã chuẩn bị.

**Say**

Let’s try Ohm’s Law. I’ve left one connection out. Before I close the switch, look at the message. It tells me what to check. I’ll connect the missing terminals and move to the next step.

Now I’ll close switch K, move to conductor X, and set the source to two volts. The voltmeter shows the voltage across X. The ammeter shows the current through it. Let’s read both meters together.

I’ll select Record trial. This row is temporary. I can measure again, or I can confirm it. I’ll confirm it now.

Here’s a comparison I prepared earlier. At the same voltage, which conductor carries more current? Bảo will explain how we check whether these readings make sense.

## Slide 11 — Measurement methods

**Bảo · 09:00–09:45**

**Thao tác** — Chỉ ba mốc 0, ½, 1 rồi chỉ vị trí hai đồng hồ trên mạch.

**Say**

Watch the direction of the bob. We start at the center, moving right. When it comes back through the center moving left, that’s only half a cycle. When it crosses moving right again, that’s one full cycle. Divide the total time by the number of cycles to get the period.

For Ohm’s Law, the ammeter goes in series. The voltmeter goes across the conductor. Convert milliamps to amps before dividing voltage by current, and only divide when the current is nonzero.

## Slide 12 — Scientific validation

**Bảo · 09:45–11:00**

**Thao tác** — Đây là ví dụ lý thuyết. Chỉ lần lượt công thức, đồng hồ, bảng và đồ thị.

**Say**

We used reference equations to check both experiments. For a small angle, the pendulum period is two pi times the square root of length over gravity. At half a meter, with gravity around nine point eight, we expect about one point four two seconds. Timing ten cycles reduces the effect of reaction time on each period.

For an ideal circuit, two volts across one hundred ohms gives twenty milliamps. That’s an example. In the lab, the meter model and rounding can affect the displayed value.

We compare the reference with the solver, then follow the reading to the instrument, the table, and the graph. That helps us tell a calculation error from a display error. Linh will show how we test the complete workflow.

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

## Slide 19 — Appendix · Coverage metrics

**Linh · Q&A**

**Thao tác** — Linh • Chỉ mở khi được hỏi về coverage. Dùng mốc 27/12 cho 40/43.

**Say**

Statement coverage tells us which instructions ran. Branch coverage asks whether we tried different outcomes of a decision. On December 27, automated tests exercised 40 of 43 features. A failed check still counts as exercising a feature. The five simulated AI checks tell us nothing about the live provider’s availability.

## Slide 20 — Q&A · From requirement to test

**Khôi · Q&A**

**Thao tác** — Khôi • Chỉ mở khi được hỏi về truy vết yêu cầu. Tách duyệt phạm vi khỏi nghiệm thu sản phẩm.

**Say**

We turned a requirement into an observable test. Confirm one reading, start another, and retry. The first row must stay unchanged. We separated temporary and confirmed data in the design, then checked the table after retry. I approved the scope of 264 cases. Final release acceptance is still open.
