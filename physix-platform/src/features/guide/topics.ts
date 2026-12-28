type Step = string | [heading: string, instruction: string];

type Topic = {
    id: string;
    vi: [string, ...Step[]];
    en: [string, ...Step[]];
};

export const student: Topic[] = [
    {
        id: 'start',
        vi: [
            'Làm quen với PhysiX',
            'Chọn Tiếng Việt hoặc English ở đầu trang. Đổi ngôn ngữ vẫn giữ các lượt đã ghi.',
            'Ở cả chế độ có hướng dẫn và tự do của bài Con lắc đơn, nút đổi ngôn ngữ bị khóa từ lúc bấm Chuẩn bị đến khi bấm Dừng đo. Sau khi dừng, bạn có thể đổi ngay mà vẫn giữ số đo chưa xác nhận.',
            'Mở Thư viện thí nghiệm, chọn một bài có thể thực hiện và đọc mục tiêu ở trang giới thiệu.',
            'Chọn Bắt đầu có hướng dẫn. Đọc mục tiêu bên trái, chỉnh dụng cụ bên phải và thao tác trong khung 3D.',
        ],
        en: [
            'Getting started',
            'Choose English or Vietnamese at the top. Switching languages keeps your recorded trials.',
            'In both Guided and Open Lab for Simple Pendulum, the language selector is locked from Run until Stop timer. Once you stop, you can switch languages without losing the unconfirmed reading.',
            'Open the experiment library, pick an available experiment and read its objectives on the introduction page.',
            'Select Start Guided. Read the target on the left, adjust controls on the right and interact with the 3D scene.',
        ],
    },
    {
        id: 'library',
        vi: [
            'Tìm thí nghiệm',
            'Chọn lớp rồi chọn chương để thu hẹp danh sách. Bạn cũng có thể gõ tên bài vào ô tìm kiếm.',
            'Nếu không thấy bài, xóa từ khóa và chọn tất cả các lớp. Bài sắp ra mắt chưa mở được bàn thực hành.',
            'Mở trang giới thiệu để xem dụng cụ, giả định của mô hình và cách đo trước khi bắt đầu.',
        ],
        en: [
            'Finding experiments',
            'Choose a grade and chapter to narrow the list or search by experiment name.',
            'If the list is empty, clear the search and select all grades. Upcoming experiments do not have an active bench yet.',
            'Open the introduction to check the equipment, model assumptions and measurement procedure.',
        ],
    },
    {
        id: 'camera',
        vi: [
            'Điều khiển góc nhìn 3D',
            'Kéo vùng trống để xoay, kéo chuột phải để dịch chuyển và cuộn để thu phóng.',
            'Chọn Góc nhìn mặc định nếu mất dấu dụng cụ. Thao tác này giữ nguyên số liệu.',
            'Để đặt góc thả, kéo trực tiếp quả nặng. Khi bạn giữ quả nặng, góc nhìn được cố định.',
        ],
        en: [
            'Moving the 3D camera',
            'Drag empty space to rotate, right-drag to pan and scroll to zoom.',
            'Choose Default view to bring the equipment back into view. Your readings stay intact.',
            'Drag the bob itself to set the release angle. The camera stays still while you hold it.',
        ],
    },
    {
        id: 'pendulum',
        vi: [
            'Con lắc đơn',
            [
                'Đặt thông số lượt 1/6',
                'Chọn Bắt đầu có hướng dẫn. Ở bảng bên phải, đặt chiều dài dây 0,50 m và khối lượng 100 g. Nếu nhập bằng bàn phím, nhấn Enter. Khi cả hai giá trị khớp với mục tiêu bên trái, nút Chuẩn bị sẽ sáng.',
            ],
            [
                'Kéo quả nặng rồi thả',
                'Bấm Chuẩn bị ở thanh dưới. Giữ quả nặng trong khung 3D, kéo sang trái đến khi thước chỉ 10° rồi thả chuột. Con lắc bắt đầu dao động, đồng hồ vẫn ở 0.',
            ],
            [
                'Bắt đầu đo ở mốc 0°',
                'Chờ quả nặng đi qua đường thẳng đứng từ trái sang phải. Nhấn T hoặc bấm Bắt đầu đo ngay lúc đó và đếm 0. Nếu cần xem hình, mở Cách đếm một dao động dưới Đồng hồ bấm giờ bên phải, kể cả khi bảng trái đã thu gọn.',
            ],
            [
                'Đếm đủ 10 chu kì rồi dừng',
                'Qua 0° từ phải sang trái mới là nửa chu kì. Khi quả nặng trở lại 0° từ trái sang phải, đếm 1. Tiếp tục đếm cùng chiều và nhấn T hoặc Dừng đo đúng lần thứ 10. Trong bài thực hành, bạn tự đếm và tự dừng.',
            ],
            [
                'Kiểm tra rồi ghi nhận',
                'Lấy thời gian t chia cho số chu kì N. Ví dụ, nếu đo 10 chu kì hết 14,2 giây thì T = 14,2 / 10 = 1,42 giây. Bấm Đo lại nếu lỡ nhịp, hoặc Ghi nhận và tiếp theo để lưu dòng tạm.',
            ],
            [
                'Hoàn thành sáu lượt',
                'Đặt lại thông số theo từng lượt. Sau lượt 6, chọn Xác nhận số liệu. So sánh lượt 1–2 về chiều dài, 3–4 về khối lượng và 5–6 về góc thả. Hoàn thành bốn nhóm câu hỏi rồi bấm Nộp kết luận.',
            ],
        ],
        en: [
            'Simple pendulum',
            [
                'Set up trial 1 of 6',
                'Select Start Guided. On the right, set the length to 0.50 m and mass to 100 g. Press Enter after typing. Run becomes available when both settings match the targets on the left.',
            ],
            [
                'Pull and release the bob',
                'Select Run in the bottom bar. Drag the bob to the left in the 3D scene until the scale reads 10°, then release. The bob begins to swing while the stopwatch stays at zero.',
            ],
            [
                'Start timing at 0°',
                'Press T or Start timer as the bob crosses the vertical line from left to right. Count 0. For a diagram, open How to count one oscillation under Stopwatch on the right, even with the left panel folded.',
            ],
            [
                'Stop after 10 full cycles',
                'The right-to-left crossing marks half a cycle. Count 1 at the next left-to-right crossing of 0°. Count only returns in that direction. Press T or Stop timer on return 10. You count and stop the actual trial yourself.',
            ],
            [
                'Check and save the reading',
                'Divide elapsed time t by the cycle count N. For example, 14.2 seconds over 10 cycles gives T = 14.2 / 10 = 1.42 seconds. Choose Retry trial if mistimed or Next trial to save the provisional row.',
            ],
            [
                'Finish all six trials',
                'Match the new settings each time. After trial 6 select Confirm measurements. Compare trials 1–2 for length, 3–4 for mass and 5–6 for angle. Complete the four question groups and select Submit conclusions.',
            ],
        ],
    },
    {
        id: 'ohm',
        vi: [
            'Định luật Ohm',
            [
                'Nối dây và kiểm tra mạch',
                'Ngắt khóa K và đặt nguồn ở 0 V. Trên bàn 3D, bấm lần lượt hai chốt để nối dây, bấm vào dây để gỡ. Mắc ampe kế nối tiếp với X và vôn kế song song với X. Bạn có thể bấm Nối dây mẫu ở thanh dưới. Khi cả sáu dây đúng và các mục kiểm tra đều được đánh dấu, bấm Tiếp theo.',
            ],
            [
                'Đóng khóa K',
                'Giữ nguồn ở 0 V. Bấm cầu dao trên bàn hoặc Đóng khóa K ở bảng phải. Nếu K chưa đóng được, kiểm tra lại các chốt theo sơ đồ. Khi K đã đóng, bấm Tiếp theo.',
            ],
            [
                'Đo vật dẫn X ở năm mức điện áp',
                'Ở bảng phải, chọn 2 V. Đọc hiệu điện thế U trên vôn kế và cường độ dòng điện I trên ampe kế. Bấm Ghi số liệu, kiểm tra dòng tạm rồi bấm Xác nhận hoặc Đo lại. Lặp lại ở 4, 6, 8 và 10 V. Nếu nút ghi bị mờ, kiểm tra mức kế tiếp. Khi thấy X (5/5), bấm Tiếp theo.',
            ],
            [
                'Đổi từ X sang Y',
                'Ngắt khóa K trước, sau đó bấm 0 V. Bấm vào vật dẫn X trên bàn hoặc trong bảng điều khiển. Khi nhãn đổi thành Vật dẫn Y, kiểm tra lại dây rồi bấm Tiếp theo.',
            ],
            [
                'Đo vật dẫn Y',
                'Đóng lại K. Lần lượt chọn 2, 4, 6, 8 và 10 V. Ở mỗi mức, ghi và xác nhận một dòng như với X. Khi cả X và Y đều đủ 5/5, bấm Tiếp theo.',
            ],
            [
                'Đọc đồ thị và nộp bài',
                'Ngắt K để mở nút Xem kết quả & kết luận ở thanh dưới. Trên đồ thị I–U, chọn cùng một giá trị U, chẳng hạn 6 V, rồi so sánh I của X và Y. Hoàn thành kết luận, bấm Nộp bài và xem lại nhóm chưa đạt.',
            ],
        ],
        en: [
            'Ohm’s law',
            [
                'Wire and check the circuit',
                'Open switch K and set the source to 0 V. Click two terminals to connect them or a wire to remove it. Connect the ammeter in series with X and the voltmeter across X. Alternatively, select Auto-wire in the bottom bar. Once all six wires and checks are correct, choose Next step.',
            ],
            [
                'Close switch K',
                'Keep the source at 0 V. Click the switch on the bench or Close Switch on the right. If K stays open, check the terminals against the diagram. Once K closes, choose Next step.',
            ],
            [
                'Measure X at five voltages',
                'Select 2 V on the right. Read voltage U on the voltmeter and current I on the ammeter. Select Record trial, check the provisional row, then Confirm or Measure again. Repeat at 4, 6, 8 and 10 V. If recording is disabled, check the next requested setting. At X (5/5), select Next step.',
            ],
            [
                'Change from X to Y',
                'Open K first, then select 0 V. Click conductor X on the bench or in the controls. Check that the label now reads Conductor Y, verify the wires and select Next step.',
            ],
            [
                'Measure Y',
                'Close K again. Select 2, 4, 6, 8 and 10 V in order. Record and confirm one row at each voltage as you did for X. When both series show 5/5, select Next step.',
            ],
            [
                'Read the graph and submit',
                'Open K to enable Results & conclusions in the bottom bar. On the I–U graph, compare currents for X and Y at the same voltage, such as 6 V. Complete your conclusions, submit and review any failed group.',
            ],
        ],
    },
    {
        id: 'results',
        vi: [
            'Kết quả và đánh giá',
            'Với con lắc, so sánh ba cặp lượt đo về chiều dài, khối lượng và góc thả. Hoàn thành bốn nhóm rồi chọn Nộp kết luận.',
            'Với định luật Ohm, đọc đồ thị I–U của X và Y, hoàn thành kết luận rồi chọn Nộp bài.',
            'Đọc phản hồi, sửa nhóm chưa đạt và nộp lại. Lưu báo cáo trước khi đóng tab nếu cần.',
        ],
        en: [
            'Results and assessment',
            'For the pendulum, compare the three pairs for length, mass and angle. Complete all four groups and select Submit conclusions.',
            'For Ohm’s law, read the I–U plot for X and Y, complete your conclusions and submit.',
            'Review feedback, correct any failed group and resubmit. Save your report before closing the tab if needed.',
        ],
    },
    {
        id: 'open',
        vi: [
            'Thí nghiệm tự do',
            'Hoàn thành đạt yêu cầu bài có hướng dẫn để mở chế độ tự do cho riêng thí nghiệm đó trong phiên này.',
            'Với con lắc, nhập số nguyên dương N trước khi đo, chẳng hạn 5 hoặc 20. Bấm T ở mốc 0 và bấm lại khi đếm đủ N chu kì. Chu kì T bằng thời gian đo t chia cho N.',
            'Với định luật Ohm, thay đổi điện áp và so sánh các điểm đo. Ngắt K trước khi sửa dây.',
        ],
        en: [
            'Open Lab',
            'Pass Guided Lab to unlock Open Lab for that experiment in this session.',
            'For the pendulum, enter a positive whole number such as 5 or 20. Press T at count 0 and again after the chosen N cycles. The period T equals elapsed time t divided by N.',
            'For Ohm’s law, vary the voltage and compare plotted readings. Open K before changing wires.',
        ],
    },
    {
        id: 'help',
        vi: [
            'Câu hỏi thường gặp',
            [
                'Nút bị mờ?',
                'Kiểm tra chiều dài và khối lượng của lượt đo, hoặc trạng thái khóa K và mức điện áp kế tiếp.',
            ],
            [
                'Bấm nhầm?',
                'Đo lại chỉ bỏ dòng tạm. Xác nhận làm lại toàn bài sẽ xóa số liệu và kết luận lần này nhưng giữ quyền đã mở.',
            ],
            [
                'Tải lại trang?',
                'Cùng tab giữ số liệu đã xác nhận và bỏ dòng tạm. Đóng tab kết thúc phiên.',
            ],
            [
                'AI chưa kết nối?',
                'Trợ lý có thể hiện gợi ý có sẵn. Kiểm tra giá trị trước khi áp dụng và tự rút ra kết luận.',
            ],
        ],
        en: [
            'Common questions',
            [
                'Button disabled?',
                'Check the target length and mass or the switch and next voltage setting.',
            ],
            [
                'Mistimed a trial?',
                'Retry trial or Measure again discards only the provisional row. Confirming Restart clears this attempt’s readings and conclusions but keeps earned access.',
            ],
            [
                'Reloading?',
                'The same tab keeps confirmed rows and drops provisional readings. Closing the tab ends the session.',
            ],
            [
                'AI offline?',
                'The assistant can show built-in hints. Check suggested values before applying them and draw your own conclusions.',
            ],
        ],
    },
];

export const teacher: Topic[] = [
    {
        id: 'start',
        vi: [
            'Chuẩn bị tiết học',
            'Mở cùng Thư viện thí nghiệm với học sinh. Chọn ngôn ngữ ở đầu trang và kiểm tra video trước khi chiếu.',
            'Mỗi nhóm dùng một tab. Phân công một em điều khiển, một em quan sát và một em ghi số liệu. Đổi vai sau mỗi lượt.',
            'Thu gọn bảng trái để chiếu rõ dụng cụ. Cuộn để phóng to, chọn Góc nhìn mặc định để trở về toàn cảnh.',
        ],
        en: [
            'Preparing a lesson',
            'Use the same experiment library as your students. Select a language at the top and check the video before projecting.',
            'Use one tab per group. Assign an operator, an observer and a recorder. Rotate roles after each trial.',
            'Collapse the left panel to show the apparatus. Scroll to zoom and select Default view to restore the scene.',
        ],
    },
    {
        id: 'pendulum',
        vi: [
            'Minh họa một chu kì',
            [
                'Cho lớp dự đoán',
                'Ở lượt 1, đặt 0,50 m, 100 g và góc thả 10°. Mở Cách đếm một dao động dưới đồng hồ bên phải. Thu gọn bảng trái và hỏi “Khi nào con lắc đi hết một chu kì?”',
            ],
            [
                'Dừng video ở mốc đếm',
                'Chỉ vào lần qua 0° từ trái sang phải và đếm 0. Khi quả nặng qua theo chiều ngược lại, hỏi vì sao mới được nửa chu kì. Chờ đến lần qua 0° cùng chiều ban đầu để đếm 1.',
            ],
            [
                'Cho học sinh tự đo',
                'Một em nhấn T tại mốc 0, một em đếm thành tiếng, một em kiểm tra chiều chuyển động. Nhấn T lần nữa khi đủ 10 chu kì. Nếu đếm nhầm, chọn Đo lại trước khi ghi nhận. Yêu cầu giải thích T = t/N.',
            ],
            [
                'So sánh kết quả',
                'Phân mỗi nhóm một cặp lượt trong bảng bên dưới. Hỏi đại lượng nào thay đổi và hai đại lượng nào giữ nguyên. Sau khi đạt bài, vào chế độ tự do, đo cùng điều kiện với N = 5 và N = 20 rồi so sánh sai số bấm giờ.',
            ],
        ],
        en: [
            'Demonstrating one cycle',
            [
                'Ask for a prediction',
                'Use 0.50 m, 100 g and a 10° release for trial 1. Open How to count one oscillation below the stopwatch on the right. Fold the left panel and ask when a full cycle ends.',
            ],
            [
                'Pause the video at the reference point',
                'Count 0 when the bob crosses 0° from left to right. Ask why the reverse crossing marks only half a cycle. Count 1 on the next crossing in the original direction.',
            ],
            [
                'Have students time a trial',
                'Assign one student to press T at count 0, one to count aloud and one to check direction. Press T again at 10 full cycles. Retry a miscount before saving. Ask students to explain T = t/N.',
            ],
            [
                'Compare results',
                'Assign each group a pair of trials from the table below. Ask which variable changes and which two stay fixed. After passing Guided, compare timing errors in Open Lab at N = 5 and N = 20 under identical conditions.',
            ],
        ],
    },
    {
        id: 'ohm',
        vi: [
            'Minh họa định luật Ohm',
            [
                'Đọc sơ đồ trước khi nối',
                'Ngắt K, đưa nguồn về 0 V và chiếu sơ đồ. Mời một em chỉ đường đi của dòng điện qua ampe kế và X, một em chỉ hai đầu vôn kế. Dùng Nối dây mẫu để cả lớp đối chiếu.',
            ],
            [
                'Phân công đo vật dẫn X',
                'Đóng K. Một em chọn lần lượt 2, 4, 6, 8 và 10 V, một em đọc U và I kèm đơn vị, em còn lại kiểm tra trước khi xác nhận từng dòng. Hỏi “Nếu U tăng gấp đôi thì I thay đổi thế nào?”',
            ],
            [
                'Đổi vật dẫn và kiểm chứng',
                'Chờ học sinh nêu đủ hai thao tác ngắt K và đưa nguồn về 0 V trước khi đổi sang Y. Đóng K, đo lại cùng năm mức và hỏi vì sao phải giữ các mức điện áp giống nhau.',
            ],
            [
                'Thảo luận đồ thị',
                'Ngắt K và chiếu đồ thị I–U. Cho hai nhóm đọc I của X và Y ở 6 V, đổi mA sang A rồi tính R = U/I. Hỏi “Vật nào có điện trở lớn hơn? Điểm nào trên đồ thị giúp em kết luận?”',
            ],
        ],
        en: [
            'Demonstrating Ohm’s law',
            [
                'Read the diagram before wiring',
                'Open K, set 0 V and project the diagram. Have one student trace the path through the ammeter and X, and another point to the voltmeter terminals. Use Auto-wire to check the circuit.',
            ],
            [
                'Assign roles for X',
                'Close K. One student selects 2, 4, 6, 8 and 10 V in order, another reads U and I with units and a third checks each row before confirmation. Ask what happens to I when U doubles.',
            ],
            [
                'Change conductors and test the prediction',
                'Wait for students to identify both actions before changing to Y. Open K and return the source to 0 V. After switching, close K, repeat the five readings and ask why the voltages must match.',
            ],
            [
                'Discuss the graph',
                'Open K and project the I–U graph. Have two groups read I for X and Y at 6 V, convert mA to A and calculate R = U/I. Ask which resistance is higher and which points support their answer.',
            ],
        ],
    },
    {
        id: 'review',
        vi: [
            'Đánh giá và thảo luận',
            'Yêu cầu mỗi nhóm trình bày một dòng đã xác nhận, một sai số có thể gặp và cách xử lý. Dùng gợi ý có sẵn khi AI chưa kết nối để đặt câu hỏi cho nhóm.',
            'Đọc phản hồi sau khi nộp kết luận. Cho nhóm sửa và nộp lại. Mỗi bài đạt sẽ mở chế độ tự do tương ứng trong phiên.',
            'Đo lại bỏ dòng tạm. Làm lại toàn bài xóa số liệu và kết luận hiện tại. Tải lại cùng tab giữ các dòng đã xác nhận. Lưu báo cáo trước khi đóng tab.',
        ],
        en: [
            'Review and discussion',
            'Ask each group to present one confirmed row, a possible error and a correction. When AI is offline, use built-in hints as discussion prompts.',
            'Review feedback after submission. Let groups revise and resubmit. Passing each experiment unlocks its Open Lab for this session.',
            'Retry or Measure again drops the provisional row. Restart clears the attempt’s data and conclusions. Reload keeps confirmed rows in the same tab. Save reports before closing it.',
        ],
    },
];
