# PhysiX PA5 — Khôi

| Time | Speaker | Slides | Duration |
| --- | --- | --- | --- |
| 00:00–03:00 | Khôi | 1–6 | 3 minutes |
| 03:00–05:30 | Phúc | 7–8 | 2 minutes 30 seconds |
| 05:30–09:00 | Huy | 9–10 | 3 minutes 30 seconds, including demo |
| 09:00–11:00 | Bảo | 11–12 | 2 minutes |
| 11:00–14:00 | Linh | 13–16 | 3 minutes, including AI |
| 14:00–15:00 | Khôi | 17–18 | 1 minute |

Read the English under Say. Vietnamese cues are for rehearsal. Times use the group timer.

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

