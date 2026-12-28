# PhysiX · Team speaking script

29 December 2026 · Group 04 · SCRUM-32 v0.13 · 15 minutes including the demo.

Speak the English paragraphs. Follow the Vietnamese cues silently. Use slides 19–20 only for questions. Times are rehearsal targets.

| Speaker | Main slides | Time | Words |
| --- | --- | --- | --- |
| [Khôi](Khôi_Speaking_Script.md) | 1, 2, 3, 4, 5, 6, 17, 18 | 04:00 | 415 |
| [Phúc](Phúc_Speaking_Script.md) | 7, 8 | 02:30 | 249 |
| [Huy](Huy_Speaking_Script.md) | 9, 10 | 03:30 | 230 |
| [Bảo](Bảo_Speaking_Script.md) | 11, 12 | 02:00 | 213 |
| [Linh](Linh_Speaking_Script.md) | 13, 14, 15, 16 | 03:00 | 268 |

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

## Slide 7 — Application architecture

**Phúc · 03:00–04:30**

**Thao tác** — Lần theo mũi tên bên trái trước. Sau đó chỉ sang Worker và Gemini.

**Say**

Let’s follow one click. When a student confirms a reading, the React interface sends an action to our Zustand store. The store keeps track of the current step and which readings the student has accepted.

We built the browser app in TypeScript. The simulation core handles the physics and checks the circuit. Three.js draws the scene through React Three Fiber. The instruments and table use the same calculated values. We use session storage to restore readings when a student refreshes the same tab.

Now follow the second path. When a student asks for help, the browser sends the question and the current lab step to our backend. One Cloudflare Worker serves the app and handles the API. It calls Gemini and keeps the key on the server. The student must confirm a suggested change, and the lab checks it again before applying it.

## Slide 8 — Physics and recorded data

**Phúc · 04:30–05:30**

**Thao tác** — Chỉ cách tách dữ liệu tạm và đã xác nhận. Phân biệt lưu với khôi phục. Báo Huy mở thư viện.

**Say**

Why separate the physics from the graphics? Think of two laptops drawing the same pendulum at different frame rates. We want them to use the same physics. Our solver advances in steps of one millisecond. The renderer draws the motion between those steps. We can test the solver without opening a 3D scene.

We keep a temporary reading separate from a confirmed one. Each confirmed row is a snapshot. We also learned to test saving and reloading together. In one long session, the app accepted a reading it could not restore. Linh will explain that test. First, Huy will show how a student records a trial.

## Slide 9 — Demo · Simple Pendulum

**Huy · 05:30–07:10**

**Thao tác** — Guided, 0.50 m, 100 g, Run, kéo 10°. Bấm T ở mốc 0 và 10. Chọn Next trial. Mở tab đã chuẩn bị, chỉ góc lượt 5 và 6.

**Say**

I’ll open Simple Pendulum and check the first target. I’ll set the length to half a meter and the mass to one hundred grams. Now I’ll release the bob from ten degrees.

I’ll start timing when it crosses the center from left to right. That’s zero. I’ll stop after ten complete cycles.

Here’s my reading. I can retry if I stopped too early. I’ll choose Next trial to keep this one.

I prepared this second session earlier. Look at the last two trials. The angle changes from ten degrees to five. Repeating ten degrees would fail this check. Once I complete the measurements and pass the assessment, I can enter Open Lab.

## Slide 10 — Demo · Ohm’s Law

**Huy · 07:10–09:00**

**Thao tác** — K mở, nguồn 0 V. Cho xem lỗi, sửa dây, Next → đóng K → Next → X → 2 V. Đọc số thực tế và đơn vị. Record trial → Confirm. Chuyển sang tab X/Y đã chuẩn bị.

**Say**

Let’s try Ohm’s Law. I’ve left one connection out. Before I close the switch, look at the message. It tells me what to check. I’ll connect the missing terminals and move to the next step.

Now I’ll close switch K, move to conductor X, and set the source to two volts. The voltmeter shows the voltage across X. The ammeter shows the current through it. Let’s read both meters together.

I’ll select Record trial. This row is temporary. I can measure again, or I can confirm it. I’ll confirm it now.

Here’s a comparison I prepared earlier. Both conductors have the same voltage across them. Which one carries more current? Bảo will explain how we check the readings.

## Slide 11 — Measurement methods

**Bảo · 09:00–09:45**

**Thao tác** — Chỉ ba mốc 0, ½, 1 rồi chỉ vị trí hai đồng hồ trên mạch.

**Say**

Watch the direction of the bob. We start at the center, moving right. When it comes back through the center moving left, that’s only half a cycle. When it crosses moving right again, that’s one full cycle. Divide the total time by the number of cycles to get the period.

For Ohm’s Law, the ammeter goes in series. The voltmeter goes across the conductor. Convert milliamps to amps before dividing voltage by current, and only divide when the current is nonzero.

## Slide 12 — Scientific validation

**Bảo · 09:45–11:00**

**Thao tác** — Dùng ví dụ lý tưởng ở 2 V cho cả X và Y. Tách sai số dụng cụ khỏi việc app từ chối giá trị biên 1,95 V.

**Say**

We used reference equations to check both experiments. For a small angle, the pendulum period is two pi times the square root of length over gravity. At half a meter, with gravity around nine point eight, we expect about one point four two seconds. Timing ten cycles reduces the effect of reaction time on each period.

At two volts, an ideal twenty-ohm conductor carries one hundred milliamps. A hundred-ohm conductor carries twenty. Our meter model can change those readings slightly. A different issue appeared in testing. The app rejected one point nine five volts, right at the allowed lower limit for two volts.

We check the input rule separately from the calculation. Then we compare the instrument, the saved row and the graph. Linh will show how we tested the full workflow.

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

## Slide 19 — Appendix · Coverage metrics

**Linh · Q&A**

**Thao tác** — Linh • Chỉ mở khi được hỏi về coverage. Dùng mốc 27/12 cho 40/43.

**Say**

Statement coverage tells us which instructions ran. Branch coverage asks which outcomes we tried. Our automated tests exercised 40 of 43 features, including features with failed checks. In the later local retest, 472 Vitest tests and 48 backend tests passed. Separate component checks found 19 failures. These runs answer different questions, so we keep their totals separate.

## Slide 20 — Q&A · From requirement to test

**Khôi · Q&A**

**Thao tác** — Khôi • Nếu được hỏi về truy vết, nêu yêu cầu, mốc 50 và 51, kết quả và quyết định. Đây là kiểm tra cục bộ.

**Say**

Students should recover every reading the app accepts. We tested that rule at the limit. After save fifty, six Guided rows and fifty Open rows came back. After save fifty-one, both tables were empty. The local report records that failure. I would ask Phúc and Linh to repeat the check on the deployed build before signing off.
