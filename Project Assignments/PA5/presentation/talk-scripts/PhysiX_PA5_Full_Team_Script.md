# PhysiX PA5 — Team speaking script

Rewritten for the current short slide headings. English speech with Vietnamese action cues. Read only the text under **Say**. Slides 19–20 are for questions and have no planned talk time.

## Timing

| Time | Speaker | Slides | Duration |
| --- | --- | --- | --- |
| 00:00–03:00 | Khôi | 1–6 | 3 minutes |
| 03:00–05:30 | Phúc | 7–8 | 2 minutes 30 seconds |
| 05:30–09:00 | Huy | 9–10 | 3 minutes 30 seconds, including demo |
| 09:00–11:00 | Bảo | 11–12 | 2 minutes |
| 11:00–14:00 | Linh | 13–16 | 3 minutes, including AI |
| 14:00–15:00 | Khôi | 17–18 | 1 minute |

The plan totals 15 minutes. Khôi speaks for 4 minutes overall. Each member has at least 2 minutes. Timing includes actions, pauses and handoffs and must be checked in rehearsal.

## Slide 1 — PhysiX<span class="accent">.</span>

**Khôi · 00:00–00:20**

**Thao tác** — Mở bìa, giới thiệu trực tiếp với khán giả.

**Say**

Good afternoon, everyone. We are Group Four, and this is PhysiX, our three-dimensional physics laboratory.

We will demonstrate the app and explain how we applied software engineering, from understanding the users to designing, building and testing the product.

## Slide 2 — Users and product vision

**Khôi · 00:20–00:55**

**Thao tác** — Chỉ người dùng và giá trị sản phẩm.

**Say**

Our users are physics students and teachers in Vietnam. Students need to understand how an experiment leads to a measurement and a conclusion. Teachers need a practical way to demonstrate that process.

PhysiX brings the apparatus, instructions and recorded results into one browser app. Students can change supported settings, take measurements and compare trials. Teachers use the same interface.

For our first working product, we focus on two Grade Eleven experiments.

## Slide 3 — Project journey · PA1–PA5

**Khôi · 00:55–01:30**

**Thao tác** — Chỉ từng PA. Nhấn mối liên hệ yêu cầu → thiết kế → kiểm thử.

**Say**

The project developed across five assignments.

In PA1, we defined the problem and product vision. In PA2, we turned that vision into requirements and use cases. PA3 helped us design the architecture and interface. In PA4, we built the experiments and prepared the test plan. PA5 brings the app, automated tests and reports together.

The connection matters. Requirements guide the design, and tests check whether the implementation matches those requirements.

## Slide 4 — MVP scope

**Khôi · 01:30–02:00**

**Thao tác** — Chỉ Guided → Open Lab. Không liệt kê tính năng tương lai như đã có.

**Say**

Our MVP contains Simple Pendulum and Ohm’s Law.

Guided Lab starts with prepared apparatus and clear steps. After completing the guided activity, users can explore supported settings in Open Lab.

We also include bilingual guidance and contextual AI. We deferred user accounts to concentrate on complete experiment workflows. This was a scope decision. The wider product vision describes more than this first implemented release.

## Slide 5 — Team roles and collaboration

**Khôi · 02:00–02:25**

**Thao tác** — Chỉ vai trò và nêu cách bàn giao.

**Say**

I handle requirements and project coordination. Phúc leads architecture and integration. Huy develops the interface. Bảo checks the physics, and Linh handles AI and testing.

Jira records responsibility. Git branches and pull requests make changes reviewable. Weekly reports show progress and dependencies. These tools support our process of assigning, implementing, checking and reviewing work.

## Slide 6 — Use-case overview

**Khôi · 02:25–03:00**

**Thao tác** — Đi theo luồng use case. Chuyển mic cho Phúc.

**Say**

The use cases describe what users can achieve.

A learner selects an experiment, reads its introduction, follows the procedure and confirms measurements. They can then compare results, complete the assessment and explore Open Lab. The AI assistant supports them during the experiment.

We use these flows to write acceptance criteria and tests. For example, repeating a measurement must keep earlier confirmed rows.

Phúc will explain how the design supports this workflow.

## Slide 7 — Application architecture

**Phúc · 03:00–04:30**

**Thao tác** — Chỉ từng vùng trên sơ đồ theo lời nói. Dừng ngắn ở browser → backend → Gemini.

**Say**

Thank you, Khôi. This is our application architecture.

We chose a layered client–server design. Each part has a clear job.

In the browser, React provides the interface. TypeScript helps us define the data and actions shared between components. Zustand coordinates the current step, settings and recorded trials.

The simulation core calculates the physics and checks valid actions. Three.js and React Three Fiber display the laboratory, moving objects and instruments. The scene uses the calculated state to present the experiment.

The browser also sends AI questions to our custom backend. That backend checks the request and calls Gemini. The API key stays on the server. Cloudflare serves the application files and API through one Worker.

This applies separation of concerns. We can test the physics without rendering the room, and change the AI provider without rewriting the simulation. The diagram also shows browser-session storage, which supports recovery within the tab’s session.

## Slide 8 — Physics and recorded data

**Phúc · 04:30–05:30**

**Thao tác** — Chỉ Calculate → Present → Record. Chuyển mic cho Huy.

**Say**

Let us follow one measurement through the design.

First, the solver calculates the physical state. For the pendulum, it advances in fixed steps of one millisecond. A slower screen update does not change that calculation interval.

Second, the scene and instruments show values from this state. They must agree with each other.

Third, confirming a trial saves a snapshot. That recorded value must stay unchanged when the next trial begins.

This design gives us clear responsibilities and makes errors easier to investigate. We can ask whether a problem comes from calculation, display or recording. It also keeps AI suggestions subject to the same validation rules.

Huy will now show these ideas in the app.

## Slide 9 — Demo · Simple Pendulum

**Huy · 05:30–07:10**

**Thao tác** — Mở sẵn thư viện. Làm một lượt thật, chỉ nói câu về ghi nhận sau khi row thực sự xuất hiện. Tab hoàn thành phải được giới thiệu là chuẩn bị sẵn.

**Say**

I will start with Simple Pendulum.

From the library, I open the introduction and enter Guided Lab. The instructions show the target, while the controls let me set the apparatus.

I set the length to zero point five metres and the mass to one hundred grams. I select Run, pull the bob to ten degrees and release it.

At the first left-to-right centre crossing, I start the timer and count zero. I stop after ten complete cycles, then confirm the measurement.

Here is the recorded row.

This other tab is a prepared completed session. It lets us show the trial comparison and results within the presentation time. After passing the guided activity, the user can enter Open Lab and explore supported settings.

## Slide 10 — Demo · Ohm’s Law

**Huy · 07:10–09:00**

**Thao tác** — Để sẵn một lỗi dây có thể sửa nhanh. Thao tác và đọc giá trị thật. Chỉ nói đã ghi nhận sau khi Confirm thành công.

**Say**

Now I will demonstrate Ohm’s Law.

I have left one connection incomplete. The app explains the wiring problem. I correct it, set the voltage and close the switch.

The instruments now show voltage and current, with their units.

Recording creates a temporary reading. I can select Measure Again to repeat it, or Confirm to keep it. Confirming adds the row to the recorded data. Earlier confirmed rows remain available.

This prepared session shows the later comparison between conductors X and Y. The table and graph help users explain the relationship between voltage and current.

We designed both labs around a complete learning task, while keeping their apparatus and procedures different. Bảo will now explain how the measurements work.

## Slide 11 — Measurement methods

**Bảo · 09:00–09:45**

**Thao tác** — Giải thích hai hình. Không chạy lại demo.

**Say**

The two experiments use different measurement methods.

For the pendulum, a full cycle ends when the bob returns to the same position moving in the same direction. The opposite-direction crossing is only half a cycle. We time several full cycles, then divide the total time by the number of cycles. Manual timing introduces reaction-time error.

For Ohm’s Law, the ammeter is in series and the voltmeter is across the conductor. We record voltage and current together. When calculating resistance, we check the units and avoid dividing by zero.

## Slide 12 — Scientific validation

**Bảo · 09:45–11:00**

**Thao tác** — Chỉ phương trình và đường đi từ reference đến graph. Nói rõ giả thiết.

**Say**

We check scientific correctness using independent reference equations.

For the pendulum, the small-angle reference is two pi times the square root of length divided by gravity. We state the assumptions because a reference is meaningful only within its intended conditions.

For an ideal supported circuit, current equals voltage divided by resistance. The configured instrument model and display rounding also affect the readings users see.

Our checks follow the full path from the equation to the solver, instruments, recorded row and graph. The values must stay consistent across those parts.

This connects testing theory with our project. Verification checks the implementation against expected results. Scientific validation examines whether the model and assumptions are suitable for the experiment. We record tolerances so the checks can be repeated.

Linh will explain our AI and automated testing.

## Slide 13 — Contextual AI assistant

**Linh · 11:00–11:45**

**Thao tác** — Panel đã mở đúng bước. Hỏi “What should I do at this step?” Chỉ nhận xét câu trả lời sau khi quan sát thật.

**Say**

Our assistant knows the selected experiment, current step and relevant measurements. I will ask what to do at this step.

We check whether its answer matches the lab in front of us. If it suggests changing a setting, the user must confirm. The app checks that the change is still allowed before applying it.

If the service fails, built-in guidance lets the experiment continue. The assistant supports learning, while the simulation controls the physics.

## Slide 14 — Test plan

**Linh · 11:45–12:25**

**Thao tác** — Giải thích các cấp kiểm thử.

**Say**

We planned tests at different levels.

Unit tests check individual parts, such as a formula or input rule. Integration tests check how parts work together. Browser tests follow actions a user would perform.

We cover normal inputs, boundary values and errors. We also check retry, reload and AI failure.

Each executed case needs an actual result, pass or fail, tester and date. This gives another person enough information to understand and repeat the check.

## Slide 15 — Automated test results

**Linh · 12:25–13:05**

**Thao tác** — Đọc số rõ ràng, nhấn simulated AI.

**Say**

Our ten testing agents create cases, run them and write reports.

The recorded run passed four hundred and forty-one unit tests. The browser run passed forty-one tests, with one duplicate test skipped. Five separate tests used a simulated AI service.

We also link scenarios to features. The current mapping covers forty-one of forty-three features, pending review. This is requirements traceability. It helps us see which behavior has evidence and which still needs checking.

## Slide 16 — Code coverage

**Linh · 13:05–14:00**

**Thao tác** — Chỉ hai thanh và mốc 80%. Chuyển mic cho Khôi.

**Say**

Code coverage answers a different question. How much code did the tests actually run?

The recorded statement coverage was ninety-two point zero six percent for unit tests and eighty-four point eight two percent for system tests. Both were above the required eighty percent.

Unit coverage includes selected app logic and backend code. System coverage here measures the browser app, so we report the results separately.

These figures apply to the version identified on the slide, before Gemini. The final version needs its own measurement. Coverage shows what ran, while assertions check whether the result was correct.

Khôi will close with our quality requirements and lessons.

## Slide 17 — Quality requirements

**Khôi · 14:00–14:35**

**Thao tác** — Nêu hành vi người dùng có thể kiểm tra.

**Say**

Users also need the app to be clear and reliable.

We show units, the current step and a useful error message. Repeating a measurement must preserve confirmed trials. If AI fails, the experiment should remain usable.

For Pendulum, we approved locking the language selector from Run until Stop. After stopping, users can switch languages without losing results.

These quality requirements become observable behavior that we can test.

## Slide 18 — Results and lessons learned

**Khôi · 14:35–15:00**

**Thao tác** — Nhìn khán giả. Kết ở slide 18.

**Say**

We developed two interactive laboratories and the supporting instructions, measurements and AI assistance.

We also learned to connect the stages of software engineering. A requirement should lead to a design decision, implemented behavior and test evidence.

Our main lesson is to integrate and review complete workflows early.

Thank you. We welcome your questions about the app and our work.

## Demo preparation and rehearsal

1. Rehearse with one group timer. Speak the transition sentence while the next person prepares their tab.
2. Huy uses a clean session for the live trial and a separate prepared session for later results. Label prepared data before showing it. Include time for the real ten-cycle measurement.
3. Phúc checks approved access, the demonstrated version, tabs and backup recording before the talk. Use the exact supported workflow rather than improvising a new setup.
4. Linh rehearses one short question at a known experiment step. The answer must be checked against the actual state. If the response takes time, explain the context and confirmation rules while waiting.
5. Keep Bảo’s full two-minute section. Do not solve an overrun by cutting one member below the required speaking time.
6. Practice at a clear, natural pace. The scheduled 15 minutes is a target, not a measured rehearsal result.

## If something goes wrong

**AI is unavailable**

“The live service is unavailable. The app has returned to built-in guidance, so the experiment can continue.”

Use this only when the actual screen shows that recovery. Otherwise describe the observed result.

**The demonstration cannot continue**

“I will use our backup recording to show this step.”

Identify the recording as a backup. Do not narrate a failed action as if it succeeded.

## Before the final presentation

Review the figures on slides 15–16 together with the testing reports. This script uses the current recorded results and keeps their limitations. If reviewed results change before 29 December, change the slide and spoken numbers together. Do not invent executed-case totals or treat pending reviews as completed.

## Optional answers for appendix slides

**Slide 19 — Coverage metrics**

“Statement coverage counts executable instructions reached. Line coverage counts code lines reached. Function coverage asks whether a function was called. Branch coverage asks whether different decision outcomes were tried, such as both true and false. These measures tell us where testing could go deeper.”

**Slide 20 — From requirement to test**

“Our example is keeping confirmed measurements. We describe the expected result in a use case. The design separates temporary readings from confirmed data. The implementation controls Record, Confirm and retry. Tests compare the rows before and after those actions. Linking the requirement, code and result gives us traceability.”

Each person answers their own questions. These are preparation cues, not mandatory memorised responses.
