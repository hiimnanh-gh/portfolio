/**
 * Route-scoped bilingual localization strings exclusively for the lazy-loaded
 * `/teaching` interactive experience, Creative Coding Playground and Learning Lab.
 * Kept separate from the global entry locale bundle so the Homepage startup JS
 * stays lean and below Vite's 500 kB chunk budget (strict VI <-> EN parity verified).
 */

export const TEACHING_LAB_LOCALES = {
  vi: {
    hero: {
      kicker: "04 // GIÁO DỤC CÔNG NGHỆ",
      titleLine1: "Giảng dạy",
      titleLine2: "lập trình.",
      intro:
        "Tôi giảng dạy lập trình và xây dựng học liệu cho học sinh từ 4–18 tuổi, kết hợp tư duy thuật toán, thực hành và những trải nghiệm trực quan.",
      formulaTitle: "Quy tắc đối xứng vòng lặp",
      formulaExpr: "θ = 360° / n",
      formulaLegend:
        "θ là góc xoay sau mỗi nét · n là số lần lặp để khép kín một vòng tròn.",
      formulaCurrent: "Đang chọn: n = {count} → θ = {angle}°",
      primaryCta: "Mở Creative Coding Playground",
      secondaryCta: "Thử Phòng thí nghiệm tương tác",
      artworkLabel: "Tác phẩm toán học tạo sinh theo vòng lặp",
      artworkAria:
        "Hình họa toán học gồm {step}/{count} bước với mẫu {preset}.",
      stepCounter: "Bước {step}/{count}",
      quickPresetLabel: "Chọn mẫu hình nhanh",
      quickRepeatLabel: "Số lần lặp",
      play: "Vẽ",
      pause: "Tạm dừng",
      replay: "Vẽ lại",
      step: "1 bước",
      reset: "Đặt lại",
      openFull: "Mở bảng tham số đầy đủ",
    },
    creativeCoding: {
      kicker: "01 / CREATIVE CODING PLAYGROUND",
      heading: "Từ vài dòng lệnh đến một tác phẩm.",
      lead: "Thay đổi tham số thuật toán và quan sát hình học phản hồi ngay lập tức. Toàn bộ bản vẽ được tính toán cục bộ trên trình duyệt — không dùng trình chạy mã tùy ý.",
      programHeading: "MÃ GIẢ ĐỒNG BỘ",
      pseudocodeBadge: "PSEUDOCODE",
      liveArtworkHeading: "HÌNH HỌA TRỰC TIẾP",
      canvasAria:
        "Khung vẽ tạo sinh cho mẫu {preset}, hiển thị {step} trên {total} bước.",
      stepStatus: "Bước {step} / {total}",
      presetLabel: "Mẫu thuật toán",
      presets: {
        flower: {
          name: "Hoa xoay đối xứng",
          short: "Hoa xoay",
          concept: "Vòng lặp · Góc xoay · Tính đối xứng",
          equation: "αᵢ = i · θ  (với θ = 360° / n khi khép vòng)",
          equationNote:
            "i chạy từ 0 đến n−1 · θ là bước xoay sau mỗi cánh.",
          customAngleNote:
            "Góc tùy chỉnh có thể tạo họa tiết chồng lớp hoặc chưa khép kín 360°.",
          closedCircleNote:
            "Chế độ khép kín tự tính θ = 360° / {n} = {angle}°.",
        },
        spiral: {
          name: "Xoắn ốc hình học",
          short: "Xoắn ốc",
          concept: "Biến tăng dần · Vòng lặp · Tăng trưởng có kiểm soát",
          equation: "Lᵢ = L₀ + i · ΔL",
          equationNote:
            "L₀ = 6 (độ dài ban đầu) · ΔL là mức tăng mỗi bước · xoay góc cố định θ.",
        },
        polygon: {
          name: "Nghệ thuật đa giác",
          short: "Đa giác",
          concept: "Dựng hình · Góc ngoài đa giác · Vòng lặp lồng nhau",
          equation: "θ_ngoài = 360° / k",
          equationNote:
            "k là số cạnh đa giác đều · mỗi lớp phóng tỷ lệ và xoay thêm góc Δφ.",
        },
        tree: {
          name: "Cây phân nhánh đệ quy",
          short: "Cây đệ quy",
          concept: "Tư duy đệ quy · Cấu trúc lặp lại · Điều kiện dừng",
          equation: "L(d) = L₀ · rᵈ  (dừng khi d = 0)",
          equationNote:
            "d là độ sâu tối đa (giới hạn ≤ 8) · r là tỷ lệ rút ngắn độ dài cành.",
        },
        lissajous: {
          name: "Đường cong Lissajous",
          short: "Lissajous",
          concept: "Phương trình tham số · Tỷ lệ tần số · Giao thoa sóng",
          equation: "x = A·sin(a·t + δ),  y = B·sin(b·t)",
          equationNote:
            "a, b là tần số hai trục · δ là độ lệch pha tạo hoa văn giao thoa.",
        },
      },
      motifs: {
        label: "Nét vẽ",
        petal: "Cánh hoa",
        diamond: "Hình thoi",
        ring: "Vòng tròn",
      },
      controls: {
        repetitions: "Số lần lặp",
        angle: "Góc xoay",
        size: "Kích thước",
        fullCircle: "Khép kín 360°",
        steps: "Số bước",
        growth: "Độ tăng trưởng",
        sides: "Số cạnh",
        rotation: "Góc xoay mỗi lớp",
        depth: "Độ sâu đệ quy",
        branchAngle: "Góc rẽ nhánh",
        lengthRatio: "Tỷ lệ thu ngắn",
        freqA: "Tần số trục X (a)",
        freqB: "Tần số trục Y (b)",
        phaseDeg: "Độ lệch pha (δ)",
        palette: "Bảng màu",
        speed: "Tốc độ",
        variation: "Biến thể theo hạt giống",
        palettes: {
          "cobalt-violet": "Cobalt – Tím",
          "cyan-indigo": "Cyan – Chàm",
          "editorial-rose": "Xanh – Hồng",
        },
      },
      actions: {
        run: "Chạy",
        pause: "Tạm dừng",
        resume: "Tiếp tục",
        replay: "Vẽ lại",
        step: "Từng bước",
        reset: "Đặt lại",
        exportPng: "Tải ảnh PNG",
        exported: "Đã tải ảnh PNG cục bộ ({filename}).",
        exportFailed: "Không thể xuất ảnh trên trình duyệt này.",
      },
      lineNotes: {
        init: "Khởi tạo các giá trị toán học ban đầu trước khi vào vòng lặp.",
        loop: "Lặp lại chuỗi thao tác với số bước đã giới hạn rõ ràng.",
        outer: "Mỗi vòng lặp dựng một lớp đa giác mới với tỷ lệ tăng dần.",
        inner: "Vẽ từng cạnh đa giác đều dựa trên góc ngoài 360° / số cạnh.",
        draw: "Thực hiện thao tác vẽ hình ở vị trí và góc hiện tại.",
        turn: "Cộng thêm góc xoay vào hướng vẽ cho bước tiếp theo.",
        grow: "Tăng giá trị biến độ dài sau mỗi bước để tạo hình xoắn ốc mở rộng.",
        fn: "Gọi hàm dựng cành với độ dài và độ sâu hiện tại.",
        base: "Điều kiện dừng (base case) ngăn đệ quy chạy vô hạn.",
        left: "Rẽ nhánh sang trái theo góc âm và giảm độ sâu đi 1.",
        right: "Rẽ nhánh sang phải theo góc dương và giảm độ sâu đi 1.",
        x: "Tính tọa độ X theo hàm sin với tần số a và pha δ.",
        y: "Tính tọa độ Y theo hàm sin với tần số b.",
        plot: "Nối đoạn thẳng tới điểm (x, y) vừa tính.",
        end: "Kết thúc vòng lặp — toàn bộ hình học đã hoàn thiện.",
      },
    },
    learningLab: {
      kicker: "02 / PHÒNG THÍ NGHIỆM TƯƠNG TÁC",
      heading: "Học bằng cách thử, sai và kiểm chứng.",
      lead: "Một không gian học tập hợp nhất bốn chủ đề trọng tâm: lập trình khối lệnh, cảm biến robot, thuật toán Tin học THPT và phân loại AI nhập môn. Chuyển bài học sẽ tạm dừng bài cũ để tiết kiệm tài nguyên.",
      selectorAria: "Chọn bài thí nghiệm tương tác",
      loadingModule: "Đang nạp mô-đun bài thí nghiệm...",
      localNotice:
        "Ví dụ giáo dục nguyên bản chạy hoàn toàn cục bộ trên trình duyệt — không dùng tài liệu nội bộ, không thu thập dữ liệu học sinh.",
      tabs: {
        visual: {
          code: "01",
          label: "Lập trình trực quan",
          objective:
            "Ghép chuỗi lệnh và vòng lặp để dẫn robot vượt chướng ngại vật tới đích.",
        },
        sensors: {
          code: "02",
          label: "Robot cảm biến",
          objective:
            "Quan sát cách cảm biến khoảng cách kích hoạt nhánh điều kiện if/else.",
        },
        algorithms: {
          code: "03",
          label: "Thuật toán",
          objective:
            "Theo dõi từng phép so sánh, hoán đổi và thu hẹp khoảng tìm kiếm.",
        },
        ai: {
          code: "04",
          label: "Khám phá AI",
          objective:
            "Trải nghiệm phân loại điểm mới theo k điểm lân cận gần nhất (k-NN).",
        },
      },
    },
    visual: {
      levelLabel: "Thử thách",
      levels: {
        "level-1": {
          title: "Mức 01 · Đường thẳng",
          hint: "Dùng lệnh Tiến hoặc Lặp lại 3 lần để đưa robot tới ô đích.",
        },
        "level-2": {
          title: "Mức 02 · Rẽ và tránh tường",
          hint: "Tránh khối tường ở giữa bằng cách rẽ trái, vượt qua rồi rẽ phải.",
        },
        "level-3": {
          title: "Mức 03 · Vòng lặp & Điều kiện",
          hint: "Kết hợp Lặp lại và Nếu gặp tường → rẽ phải để đi theo hành lang chữ L.",
        },
      },
      paletteHeading: "Khối lệnh có sẵn",
      sequenceHeading: "Chương trình của bạn ({count}/{max})",
      emptySequence:
        "Chưa có khối lệnh nào. Chọn khối bên trái hoặc tải lời giải gợi ý.",
      commands: {
        move: "Tiến một bước",
        turnLeft: "Quay trái 90°",
        turnRight: "Quay phải 90°",
        repeat: "Lặp lại",
        ifWallTurnRight: "Nếu gặp tường → rẽ phải",
        stop: "Dừng",
      },
      repeatCountLabel: "Số lần",
      repeatActionLabel: "Hành động lặp",
      moveUpAria: "Đưa lệnh lên trên",
      moveDownAria: "Đưa lệnh xuống dưới",
      removeAria: "Xóa lệnh",
      actions: {
        run: "Chạy chương trình",
        pause: "Tạm dừng",
        step: "Chạy 1 bước",
        reset: "Đặt lại",
        loadExample: "Tải gợi ý",
        nextLevel: "Thử thách tiếp theo",
      },
      gridAria: "Lưới khám phá {cols}×{rows}. Robot ở cột {x}, hàng {y}.",
      stepBadge: "Bước {step}/{total}",
      commandCountBadge: "{count} khối lệnh",
      feedback: {
        ready:
          "Sắp xếp khối lệnh rồi nhấn Chạy hoặc Chạy 1 bước để kiểm tra đường đi.",
        movedForward: "Robot tiến lên một ô theo hướng đang quay mặt.",
        turnedLeft: "Robot xoay trái 90° tại chỗ.",
        turnedRight: "Robot xoay phải 90° tại chỗ.",
        ifWallTurned:
          "Phía trước có tường nên điều kiện ĐÚNG — robot tự rẽ phải 90°.",
        ifWallClear:
          "Phía trước trống nên điều kiện SAI — robot giữ nguyên hướng.",
        reachedGoal:
          "Hoàn thành! Robot đã tới đích sau {steps} bước với {commands} khối lệnh.",
        hitWall:
          "Va vào tường tại lệnh được tô đỏ. Hãy thêm lệnh rẽ hoặc chỉnh lại số lần lặp.",
        outOfBounds:
          "Robot đi ra ngoài biên lưới. Hãy kiểm tra lại hướng quay và số bước.",
        outOfCommands:
          "Đã chạy hết chương trình nhưng robot chưa tới đích. Hãy bổ sung thêm lệnh.",
        stoppedEarly: "Robot dừng lại theo lệnh Dừng trước khi tới ô đích.",
        invalidCommand:
          "Phát hiện lệnh không hợp lệ trong danh sách — thực thi đã dừng an toàn.",
        invalidRepeat: "Số lần lặp nằm ngoài phạm vi hợp lệ (1–6).",
        tooManyCommands: "Vượt quá giới hạn tối đa 14 khối lệnh.",
        stepLimit: "Đạt giới hạn bước thực thi an toàn để tránh vòng lặp vô hạn.",
        empty: "Hãy thêm ít nhất một khối lệnh trước khi chạy.",
      },
    },
    sensors: {
      scenarioLabel: "Kịch bản thử nghiệm",
      scenarios: {
        standard: "Tiêu chuẩn (28 cm)",
        close: "Phản xạ gần (15 cm)",
        clear: "Đường trống",
      },
      codeHeading: "LOGIC ĐIỀU KHIỂN",
      distanceLabel: "Khoảng cách đo (mô phỏng)",
      thresholdLabel: "Ngưỡng phát hiện",
      obstacleLabel: "Vị trí vật cản",
      obstacleClear: "Không có vật cản",
      speedLabel: "Tốc độ xe",
      unitCm: "cm (mô phỏng)",
      dragHint: "Kéo vật cản hoặc dùng thanh trượt để thay đổi khoảng cách.",
      stageAria:
        "Mô phỏng robot hai bánh phát hiện vật cản ở khoảng cách {distance} cm với ngưỡng {threshold} cm.",
      actions: {
        start: "Chạy xe",
        pause: "Tạm dừng",
        resume: "Tiếp tục",
        step: "1 bước",
        reset: "Đặt lại",
      },
      status: {
        idle: "Sẵn sàng",
        running: "Đang di chuyển",
        paused: "Tạm dừng",
        avoiding: "Đang rẽ tránh",
        turned: "Đã chuyển hướng",
        clear_end: "Hết làn đường trống",
      },
      feedback: {
        ready: "Điều chỉnh ngưỡng phát hiện hoặc vị trí vật cản rồi nhấn Chạy xe.",
        movingForward:
          "Khoảng cách {distance} cm ≥ ngưỡng {threshold} cm → nhánh else chạy: robot tiếp tục tiến thẳng.",
        detectedObstacle:
          "Khoảng cách {distance} cm < ngưỡng {threshold} cm → nhánh if kích hoạt: robot dừng lại.",
        turningRight:
          "Robot phát hiện vật cản trong vùng cảm biến nên đang chuyển hướng sang phải.",
        turnedRight:
          "Robot phát hiện vật cản trong vùng cảm biến nên chuyển hướng thành công.",
        clearComplete:
          "Không phát hiện vật cản trong vùng quét — robot hoàn thành làn đường an toàn.",
      },
    },
    algorithms: {
      groupSorting: "Sắp xếp",
      groupSearching: "Tìm kiếm",
      names: {
        bubble: "Bubble Sort",
        insertion: "Insertion Sort",
        selection: "Selection Sort",
        linear: "Linear Search",
        binary: "Binary Search",
      },
      descriptions: {
        bubble:
          "So sánh từng cặp phần tử liền kề và đổi chỗ nếu phần tử trước lớn hơn phần tử sau.",
        insertion:
          "Lấy từng khóa mới rồi dịch các phần tử lớn hơn sang phải để chèn đúng vị trí.",
        selection:
          "Tìm phần tử nhỏ nhất trong đoạn chưa sắp xếp và đưa về đầu đoạn đó.",
        linear:
          "Duyệt tuần tự từng phần tử từ trái sang phải cho tới khi gặp giá trị cần tìm.",
        binary:
          "Binary Search loại bỏ một nửa vùng tìm kiếm sau mỗi lần so sánh. Dữ liệu cần được sắp xếp trước.",
      },
      sortedRequirement: "Yêu cầu dữ liệu đã sắp xếp tăng dần",
      autoSortedNotice:
        "Dữ liệu đầu vào đã được tự động sắp xếp tăng dần để chạy Binary Search chính xác.",
      dataPresetLabel: "Bộ dữ liệu mẫu",
      dataPresets: {
        balanced: "Ngẫu nhiên",
        nearlySorted: "Gần sắp xếp",
        reversed: "Đảo ngược",
        duplicates: "Có trùng lặp",
      },
      targetLabel: "Giá trị cần tìm",
      targetMissingOption: "Không có (99)",
      speedLabel: "Tốc độ",
      actions: {
        run: "Chạy",
        pause: "Tạm dừng",
        resume: "Tiếp tục",
        stepBack: "Lùi",
        stepForward: "Tiến 1 bước",
        reset: "Đặt lại",
        regenerate: "Tạo dữ liệu mới",
      },
      stats: {
        step: "Bước",
        comparisons: "So sánh",
        swaps: "Hoán đổi",
        writes: "Ghi / Dịch",
        interval: "Khoảng tìm",
      },
      complexityTitle: "Độ phức tạp lý thuyết",
      complexityLabels: {
        best: "Tốt nhất",
        average: "Trung bình",
        worst: "Xấu nhất",
        space: "Bộ nhớ",
      },
      legend: {
        compare: "C · So sánh",
        swap: "S · Hoán đổi / Ghi",
        marker: "M · Min / Mid / Khóa",
        done: "✓ · Đã cố định / Tìm thấy",
      },
      notes: {
        ready:
          "Nhấn Chạy hoặc Tiến 1 bước để quan sát từng thao tác thực tế của thuật toán.",
        comparePair: "So sánh hai phần tử liền kề {a} và {b}.",
        swapPair: "Vì {a} > {b}, hoán đổi hai vị trí này.",
        earlyExit:
          "Không có phép hoán đổi nào trong cả lượt duyệt — mảng đã sắp xếp, dừng sớm.",
        pickKey:
          "Chọn khóa key = {key} tại chỉ số {index} để chèn vào đoạn bên trái.",
        compareKey: "So sánh phần tử {a} với khóa {key}.",
        shiftRight: "Dịch {val} sang phải một ô để mở chỗ cho khóa.",
        insertKey: "Chèn khóa {key} vào vị trí {pos}.",
        initMin: "Giả sử phần tử nhỏ nhất tạm thời là {val} tại vị trí {pos}.",
        newMin: "Tìm thấy giá trị nhỏ hơn: cập nhật min = {val}.",
        compareMin: "Kiểm tra {candidate} — không nhỏ hơn min hiện tại ({val}).",
        swapMin: "Đưa giá trị nhỏ nhất {val} về đúng vị trí {pos}.",
        done: "Hoàn tất sắp xếp — toàn bộ dãy đã theo thứ tự tăng dần.",
        searchReady: "Sẵn sàng tìm giá trị {target} bằng duyệt tuần tự.",
        binaryReady: "Sẵn sàng tìm giá trị {target} trên mảng đã sắp xếp.",
        linearMiss:
          "Ô [{index}] có giá trị {val} ≠ {target} — tiếp tục sang ô kế tiếp.",
        binaryGoRight:
          "Ở giữa [{mid}] = {val} < {target} → loại nửa trái, tìm tiếp bên phải.",
        binaryGoLeft:
          "Ở giữa [{mid}] = {val} > {target} → loại nửa phải, tìm tiếp bên trái.",
        foundAt: "Tìm thấy giá trị {target} tại chỉ số [{index}].",
        notFound: "Không tìm thấy giá trị {target} trong mảng hiện tại (kết quả -1).",
      },
    },
    ai: {
      intro:
        "Một điểm dữ liệu mới có thể được phân loại dựa trên những điểm đã biết ở gần nó nhất.",
      methodNote:
        "Đây là một phương pháp phân loại nhập môn (k-Nearest Neighbors) chạy hoàn toàn bằng toán học cục bộ — không đại diện cho mọi hệ thống AI và không gọi API bên ngoài.",
      formulaTitle: "Khoảng cách Euclid 2D",
      formulaExpr: "d(q, pᵢ) = √((x_q − xᵢ)² + (y_q − yᵢ)²)",
      formulaLegend:
        "q là điểm cần dự đoán · pᵢ là điểm mẫu đã biết nhãn A hoặc B · chọn k điểm có d nhỏ nhất.",
      modeLabel: "Chế độ tương tác trên mặt phẳng",
      modes: {
        query: "Di chuyển điểm Q",
        addA: "Thêm điểm Nhóm A (●)",
        addB: "Thêm điểm Nhóm B (◆)",
      },
      kLabel: "Số láng giềng (k)",
      datasetLabel: "Bộ mẫu minh họa",
      datasets: {
        clusters: "Hai cụm rõ rệt",
        boundary: "Vùng ranh giới gần",
      },
      actions: {
        reset: "Đặt lại mẫu",
        clear: "Xóa toàn bộ điểm",
        addQuickA: "+1 Nhóm A",
        addQuickB: "+1 Nhóm B",
        nudgeLeft: "Q trái",
        nudgeRight: "Q phải",
        nudgeUp: "Q lên",
        nudgeDown: "Q xuống",
      },
      plotAria:
        "Mặt phẳng tọa độ k-NN với {total} điểm mẫu. Điểm truy vấn Q ở ({x}, {y}). Dự đoán hiện tại: {prediction}.",
      groupA: "Nhóm A (●)",
      groupB: "Nhóm B (◆)",
      queryLabel: "Điểm truy vấn Q (◎)",
      predictionHeading: "Kết quả phân loại cục bộ",
      predictionA: "Dự đoán: Nhóm A (●)",
      predictionB: "Dự đoán: Nhóm B (◆)",
      predictionTie: "Hòa phiếu giữa Nhóm A và Nhóm B",
      predictionNone: "Chưa đủ điểm mẫu để phân loại",
      voteProportionLabel: "Tỷ lệ phiếu bầu từ {k} điểm gần nhất",
      insufficientNotice:
        "Số điểm hiện có ({total}) nhỏ hơn k = {requestedK}. Đang tính dựa trên {effectiveK} điểm sẵn có — hãy thêm điểm mới để quan sát.",
      emptyNotice:
        "Mặt phẳng đang trống. Hãy nhấn nút thêm điểm Nhóm A / Nhóm B hoặc chọn Đặt lại mẫu.",
      neighborsHeading: "{k} điểm lân cận gần nhất",
      samplesCounter: "{total}/{max} điểm mẫu",
      privacyNote:
        "100% tính toán cục bộ bằng JavaScript · Không tải ảnh · Không gửi dữ liệu ra ngoài.",
    },
    roadmap: {
      kicker: "03 / LỘ TRÌNH & DANH MỤC MÔN HỌC",
      heading: "Lộ trình phát triển tư duy lập trình.",
      lead: "Lộ trình minh họa cách một học sinh trong độ tuổi 4–18 có thể tiến từ tư duy trình tự trực quan tới dự án web, thuật toán và khám phá AI/Robotics.",
      disclaimer:
        "Đây là lộ trình minh họa định hướng học tập, không phải phân chia độ tuổi bắt buộc của tổ chức đào tạo.",
      stageNavAria: "Các giai đoạn trong lộ trình học lập trình",
      exploreLabel: "Người học khám phá",
      conceptLabel: "Khái niệm cốt lõi",
      projectLabel: "Dự án minh họa",
      tryInLab: "Thử ngay trong phòng thí nghiệm",
      stages: [
        {
          id: "thinking",
          code: "01",
          title: "Tư duy thuật toán cơ bản",
          explore:
            "Tách một nhiệm vụ lớn thành chuỗi bước rõ ràng, nhận diện quy luật lặp lại và kiểm tra từng bước.",
          concept:
            "Trình tự (Sequence), mẫu lặp (Pattern) và dự đoán kết quả trước khi chạy.",
          project: "Chuỗi hướng dẫn vẽ hình học đơn giản trên lưới tọa độ.",
          labTab: "visual",
        },
        {
          id: "visual-coding",
          code: "02",
          title: "Lập trình trực quan",
          explore:
            "Làm quen tư duy lập trình qua Scratch với khối lệnh sự kiện, vòng lặp, biến và điều kiện.",
          concept:
            "Vòng lặp, câu lệnh điều kiện, sự kiện tương tác và gỡ lỗi từng khối.",
          project:
            "Trò chơi tương tác nhỏ hoặc thiệp hoạt họa điều khiển bằng bàn phím.",
          labTab: "visual",
        },
        {
          id: "game-creation",
          code: "03",
          title: "Sáng tạo game & thế giới số",
          explore:
            "Ứng dụng lập trình trong Minecraft Education và định hướng nội dung Roblox Studio.",
          concept:
            "Tọa độ không gian, luật chơi, trạng thái nhân vật và cấu trúc kịch bản.",
          project:
            "Màn chơi giải đố tự sinh công trình bằng vòng lặp hoặc thử thách vượt chướng ngại.",
          labTab: "visual",
        },
        {
          id: "web-dev",
          code: "04",
          title: "Phát triển Web",
          explore:
            "Xây dựng trang web thực tế từ HTML, CSS, JavaScript cơ bản tới bố cục responsive và tương tác nâng cao.",
          concept:
            "Cấu trúc ngữ nghĩa, bố cục thích ứng, DOM và quản lý trạng thái giao diện.",
          project:
            "Trang hồ sơ cá nhân hoặc ứng dụng công cụ nhỏ chạy trực tiếp trên trình duyệt.",
          labTab: "algorithms",
        },
        {
          id: "informatics",
          code: "05",
          title: "Thuật toán & Tin học THPT",
          explore:
            "Hệ thống hóa tư duy lập trình, sắp xếp, tìm kiếm và bài tập định hướng Tin học lớp 11–12, ôn thi tốt nghiệp THPT.",
          concept:
            "Độ phức tạp thuật toán, tìm kiếm nhị phân, sắp xếp cơ bản và phân tích biên.",
          project:
            "Bộ bài kiểm tra thuật toán tự so sánh số phép so sánh và bước thực thi.",
          labTab: "algorithms",
        },
        {
          id: "ai-robotics",
          code: "06",
          title: "Khám phá AI & Robotics",
          explore:
            "Hiểu nguyên lý cảm biến khoảng cách, rẽ tránh vật cản và cách mô hình phân loại đơn giản học từ điểm dữ liệu.",
          concept:
            "Đọc dữ liệu cảm biến, nhánh điều kiện thời gian thực và phân loại láng giềng gần nhất.",
          project:
            "Mô phỏng xe tránh vật cản và bộ phân loại dữ liệu 2D ngay trên trình duyệt.",
          labTab: "ai",
        },
      ],
    },
    courses: {
      heading: "Chủ đề & Phạm vi tham gia thực tế",
      lead: "Phân tách minh bạch giữa nội dung đã đứng lớp trực tiếp, nội dung biên soạn giáo trình/giáo án, hỗ trợ giảng dạy và hướng nghiên cứu mở rộng.",
      filterAria: "Lọc danh mục theo vai trò tham gia",
      filters: {
        all: "Tất cả",
        direct: "Giảng dạy trực tiếp",
        curriculum: "Biên soạn giáo trình",
        support: "Hỗ trợ & Nghiên cứu",
      },
      relationBadges: {
        direct: "Giảng dạy trực tiếp",
        curriculum: "Biên soạn giáo trình & bài giảng",
        assistance: "Trợ giảng & minh họa",
        research: "Nghiên cứu mở rộng",
      },
      overviewLabel: "Tổng quan chủ đề",
      objectiveLabel: "Mục tiêu học tập",
      conceptLabel: "Khái niệm minh họa",
      items: [
        {
          id: "minecraft-edu",
          name: "Minecraft Education",
          relation: "direct",
          filterGroup: "direct",
          overview:
            "Trực tiếp đứng lớp hướng dẫn học sinh học tư duy lập trình thông qua xây dựng công trình và giải quyết nhiệm vụ trong không gian khối.",
          objective:
            "Rèn tư duy trình tự, vòng lặp, tọa độ 3D cơ bản và kiểm chứng ngay trên thế giới ảo.",
          concept: "Vòng lặp dựng khối tự động & chia nhỏ nhiệm vụ.",
        },
        {
          id: "scratch",
          name: "Scratch",
          relation: "direct",
          filterGroup: "direct",
          overview:
            "Trực tiếp giảng dạy lập trình khối lệnh trực quan cho học sinh nhỏ tuổi và người mới bắt đầu.",
          objective:
            "Hiểu luồng điều khiển, sự kiện, biến đếm và cách tự kiểm lỗi từng bước.",
          concept: "Khối lệnh vòng lặp, điều kiện và phản hồi sự kiện.",
        },
        {
          id: "intro-ai",
          name: "Lập trình & AI nhập môn",
          relation: "direct",
          filterGroup: "direct",
          overview:
            "Tích hợp các khái niệm nhập môn về dữ liệu và trí tuệ nhân tạo trong giảng dạy lập trình cơ bản và xây dựng học liệu.",
          objective:
            "Hiểu cách dữ liệu mẫu, đặc trưng và luật phân loại đơn giản ảnh hưởng tới dự đoán.",
          concept: "Phân loại k-NN 2D & chất lượng dữ liệu mẫu.",
        },
        {
          id: "robotics-support",
          name: "Hỗ trợ giảng dạy Robotics",
          relation: "assistance",
          filterGroup: "support",
          overview:
            "Tham gia trợ giảng các lớp robotics và hỗ trợ minh họa thực hành trong các buổi học trải nghiệm.",
          objective:
            "Kết nối câu lệnh điều kiện với dữ liệu cảm biến khoảng cách và chuyển động thực tế.",
          concept: "Ngưỡng cảm biến & vòng phản hồi điều khiển cơ bản.",
        },
        {
          id: "roblox-studio",
          name: "Roblox Studio",
          relation: "curriculum",
          filterGroup: "curriculum",
          overview:
            "Biên soạn giáo trình, giáo án và nội dung thực hành cho chủ đề thiết kế màn chơi và kịch bản cơ bản.",
          objective:
            "Nắm cấu trúc kịch bản tương tác, thuộc tính đối tượng và tư duy thiết kế màn chơi.",
          concept: "Sự kiện va chạm, biến trạng thái và vòng lặp trò chơi.",
        },
        {
          id: "web-dev",
          name: "Lập trình Web (Cơ bản → Nâng cao)",
          relation: "curriculum",
          filterGroup: "curriculum",
          overview:
            "Xây dựng chương trình học, bài giảng và bài thực hành từ nền tảng HTML/CSS/JavaScript tới cấu trúc giao diện nâng cao.",
          objective:
            "Tự xây dựng trang web rõ bố cục, tương thích thiết bị và xử lý sự kiện người dùng.",
          concept: "HTML ngữ nghĩa, CSS Grid/Flexbox và cập nhật DOM.",
        },
        {
          id: "highschool-cs",
          name: "Tin học THPT (Lớp 11–12 & Ôn thi)",
          relation: "curriculum",
          filterGroup: "curriculum",
          overview:
            "Biên soạn chương trình, giáo án và bộ slide hệ thống kiến thức Tin học lớp 11, lớp 12 và định hướng ôn thi tốt nghiệp THPT.",
          objective:
            "Củng cố tư duy thuật toán, cấu trúc dữ liệu cơ bản, tìm kiếm, sắp xếp và kỹ năng phân tích đề.",
          concept: "Bubble / Insertion / Selection Sort & Binary Search.",
        },
        {
          id: "game-research",
          name: "Nghiên cứu giáo dục lập trình Game",
          relation: "research",
          filterGroup: "support",
          overview:
            "Nghiên cứu phương pháp tổ chức bài học và lộ trình tiếp cận lập trình game phù hợp với học sinh phổ thông.",
          objective:
            "Định hình các ví dụ nhỏ gọn giúp học sinh hiểu vòng lặp game và tương tác mà không bị quá tải.",
          concept: "Vòng lặp khung hình, tọa độ và kiểm thử luật chơi.",
        },
      ],
    },
    experience: {
      kicker: "04 / KINH NGHIỆM & PHƯƠNG PHÁP",
      heading: "Vai trò thực tế & cách tiếp cận lớp học.",
      roleBadge: "Đang làm việc · Bán thời gian",
      roleTitle: "Giảng viên lập trình",
      roleMeta: "Bộ phận KIDS · Công ty giáo dục công nghệ · Từ 09/2026 — Hiện tại",
      privacyNote:
        "Tên đơn vị công tác, tài liệu giảng dạy nội bộ và thông tin lớp học được giữ kín theo nguyên tắc bảo mật.",
      ageStatLabel: "Độ tuổi học sinh",
      responsibilitiesHeading: "Phạm vi công việc thực tế",
      methodHeading: "Cách tiếp cận hướng dẫn cá nhân",
      methodNote:
        "Quy trình thực hành cá nhân tôi áp dụng khi hướng dẫn học sinh tự kiểm chứng bài tập (không phải chứng chỉ sư phạm chính thức).",
      methodSteps: [
        {
          code: "01",
          title: "Khám phá",
          detail:
            "Mở đầu bằng một câu hỏi trực quan hoặc mô hình chạy thử để khơi gợi tò mò trước khi nói định nghĩa.",
        },
        {
          code: "02",
          title: "Quan sát",
          detail:
            "Đặt dự đoán trước rồi quan sát từng bước thực thi để thấy chính xác điều gì xảy ra.",
        },
        {
          code: "03",
          title: "Thực hành",
          detail:
            "Chỉnh trực tiếp từng tham số, ghép lệnh hoặc thay đổi dữ liệu đầu vào trên bài tập nhỏ.",
        },
        {
          code: "04",
          title: "Điều chỉnh",
          detail:
            "Khi kết quả chưa đúng ý, thay đổi từng biến một để hiểu nguyên nhân thay vì đoán ngẫu nhiên.",
        },
        {
          code: "05",
          title: "Tự xây dựng",
          detail:
            "Áp dụng quy tắc vừa hiểu để tạo phiên bản riêng: một hoa văn, một lời giải hay một mô phỏng mới.",
        },
      ],
    },
    closing: {
      kicker: "05 / KẾT NỐI SÁNG TẠO",
      heading: "Lập trình cũng là một cách để sáng tạo.",
      body: "Từ một vòng lặp toán học đến hoa văn tạo sinh, lập trình không chỉ dừng ở phần mềm kỹ thuật mà còn nối liền với nhịp điệu, hình ảnh và biểu đạt nghệ thuật.",
      chain: ["Lập trình", "Toán học", "Nghệ thuật tạo sinh", "Biểu đạt sáng tạo"],
      links: {
        creative: "Khám phá Nghệ thuật & Âm nhạc",
        robotics: "Xem trang Robotics",
        development: "Xem dự án Lập trình",
        contact: "Trao đổi hợp tác giảng dạy",
      },
    },
  },
  en: {
    hero: {
      kicker: "04 // TECHNOLOGY EDUCATION",
      titleLine1: "Teaching",
      titleLine2: "through code.",
      intro:
        "I teach programming and develop learning materials for students aged 4–18, combining computational thinking with hands-on, visual exploration.",
      formulaTitle: "Rotational loop rule",
      formulaExpr: "θ = 360° / n",
      formulaLegend:
        "θ is the turn angle after each stroke · n is the repeat count needed to close a full circle.",
      formulaCurrent: "Current: n = {count} → θ = {angle}°",
      primaryCta: "Open Creative Coding Playground",
      secondaryCta: "Try Interactive Learning Lab",
      artworkLabel: "Loop-driven mathematical artwork",
      artworkAria:
        "Generative mathematical illustration showing {step} of {count} steps for the {preset} preset.",
      stepCounter: "Step {step}/{count}",
      quickPresetLabel: "Quick preset selector",
      quickRepeatLabel: "Repeats",
      play: "Draw",
      pause: "Pause",
      replay: "Replay",
      step: "Step",
      reset: "Reset",
      openFull: "Open full parameter controls",
    },
    creativeCoding: {
      kicker: "01 / CREATIVE CODING PLAYGROUND",
      heading: "From a few lines of logic to visual art.",
      lead: "Adjust algorithm parameters and watch the geometry respond immediately. Everything computes locally in the browser with bounded deterministic math — no arbitrary code execution.",
      programHeading: "SYNCHRONIZED LOGIC",
      pseudocodeBadge: "PSEUDOCODE",
      liveArtworkHeading: "LIVE ARTWORK",
      canvasAria:
        "Generative canvas for the {preset} preset showing {step} of {total} steps.",
      stepStatus: "Step {step} / {total}",
      presetLabel: "Algorithm preset",
      presets: {
        flower: {
          name: "Rotational Flower",
          short: "Flower",
          concept: "Loops · Rotation · Symmetry",
          equation: "αᵢ = i · θ  (where θ = 360° / n in full-circle mode)",
          equationNote:
            "i runs from 0 to n−1 · θ is the turn angle applied after each motif.",
          customAngleNote:
            "Custom angles can overlap or leave the 360° cycle intentionally open.",
          closedCircleNote:
            "Full-circle mode computes θ = 360° / {n} = {angle}° automatically.",
        },
        spiral: {
          name: "Geometric Spiral",
          short: "Spiral",
          concept: "Incremental variables · Repetition · Controlled growth",
          equation: "Lᵢ = L₀ + i · ΔL",
          equationNote:
            "L₀ = 6 (starting length) · ΔL is the growth per step · constant turn angle θ.",
        },
        polygon: {
          name: "Polygon Art",
          short: "Polygon",
          concept: "Shape construction · Exterior angles · Nested repetition",
          equation: "θ_ext = 360° / k",
          equationNote:
            "k is the polygon side count · each nested layer scales and rotates by Δφ.",
        },
        tree: {
          name: "Branching Tree",
          short: "Tree",
          concept: "Recursive thinking · Repeated structure · Base case",
          equation: "L(d) = L₀ · rᵈ  (stops when d = 0)",
          equationNote:
            "d is maximum depth (bounded ≤ 8) · r is the branch length reduction ratio.",
        },
        lissajous: {
          name: "Lissajous Harmonics",
          short: "Lissajous",
          concept: "Parametric equations · Frequency ratios · Harmonic curves",
          equation: "x = A·sin(a·t + δ),  y = B·sin(b·t)",
          equationNote:
            "a, b are axis frequencies · δ is the phase offset shaping the interference curve.",
        },
      },
      motifs: {
        label: "Motif",
        petal: "Petal",
        diamond: "Diamond",
        ring: "Ring",
      },
      controls: {
        repetitions: "Repetitions",
        angle: "Rotation angle",
        size: "Size",
        fullCircle: "Full 360° circle",
        steps: "Step count",
        growth: "Growth amount",
        sides: "Sides",
        rotation: "Layer rotation",
        depth: "Recursion depth",
        branchAngle: "Branch angle",
        lengthRatio: "Length ratio",
        freqA: "X frequency (a)",
        freqB: "Y frequency (b)",
        phaseDeg: "Phase offset (δ)",
        palette: "Palette",
        speed: "Speed",
        variation: "Seeded variation",
        palettes: {
          "cobalt-violet": "Cobalt – Violet",
          "cyan-indigo": "Cyan – Indigo",
          "editorial-rose": "Blue – Rose",
        },
      },
      actions: {
        run: "Run",
        pause: "Pause",
        resume: "Resume",
        replay: "Replay",
        step: "Step",
        reset: "Reset",
        exportPng: "Download PNG",
        exported: "Downloaded local PNG ({filename}).",
        exportFailed: "Unable to export image in this browser.",
      },
      lineNotes: {
        init: "Initialize the starting mathematical parameters before entering the loop.",
        loop: "Repeat the drawing body across a clearly bounded iteration count.",
        outer: "Each pass constructs a new polygon layer with progressive scaling.",
        inner: "Trace each regular polygon side using the exterior turn angle 360° / sides.",
        draw: "Render the geometric primitive at the current heading and scale.",
        turn: "Add the rotation angle to prepare the heading for the next iteration.",
        grow: "Increment the segment length variable so the spiral expands outward.",
        fn: "Invoke the branch procedure with the current length and remaining depth.",
        base: "The base condition terminates recursion cleanly to prevent infinite work.",
        left: "Spawn the left sub-branch at negative angle with depth reduced by 1.",
        right: "Spawn the right sub-branch at positive angle with depth reduced by 1.",
        x: "Evaluate horizontal position X using frequency a and phase offset δ.",
        y: "Evaluate vertical position Y using frequency b.",
        plot: "Connect a line segment to the newly evaluated coordinate (x, y).",
        end: "Loop complete — the full mathematical composition is rendered.",
      },
    },
    learningLab: {
      kicker: "02 / INTERACTIVE LEARNING LAB",
      heading: "Learn by testing, observing and refining.",
      lead: "One unified workspace bringing together visual command blocks, robot distance sensors, high school Informatics algorithms and introductory AI classification. Switching modes suspends inactive loops automatically.",
      selectorAria: "Select interactive learning lab mode",
      loadingModule: "Loading interactive lesson module...",
      localNotice:
        "Original portfolio educational demonstrations running entirely in your browser — no private curriculum assets and no learner data collected.",
      tabs: {
        visual: {
          code: "01",
          label: "Visual Programming",
          objective:
            "Combine sequential commands and loops to guide an explorer around walls to the goal.",
        },
        sensors: {
          code: "02",
          label: "Robot Sensors",
          objective:
            "Observe how geometry-derived distance readings trigger an if/else obstacle avoidance rule.",
        },
        algorithms: {
          code: "03",
          label: "Algorithms",
          objective:
            "Inspect actual comparisons, swaps, writes and interval narrowing step by step.",
        },
        ai: {
          code: "04",
          label: "AI Exploration",
          objective:
            "Explore how a new point can be classified using its k nearest known examples.",
        },
      },
    },
    visual: {
      levelLabel: "Challenge",
      levels: {
        "level-1": {
          title: "Level 01 · Straight path",
          hint: "Use Move forward or Repeat 3× to reach the target cell.",
        },
        "level-2": {
          title: "Level 02 · Turns & walls",
          hint: "Turn left to go around the center barrier, then turn right toward the goal.",
        },
        "level-3": {
          title: "Level 03 · Loops & logic",
          hint: "Combine Repeat with If wall → turn right to follow the L-shaped corridor.",
        },
      },
      paletteHeading: "Available commands",
      sequenceHeading: "Your program ({count}/{max})",
      emptySequence:
        "No commands yet. Add blocks from the left or load the suggested example.",
      commands: {
        move: "Move forward",
        turnLeft: "Turn left 90°",
        turnRight: "Turn right 90°",
        repeat: "Repeat",
        ifWallTurnRight: "If wall ahead → turn right",
        stop: "Stop",
      },
      repeatCountLabel: "Count",
      repeatActionLabel: "Repeated action",
      moveUpAria: "Move command up",
      moveDownAria: "Move command down",
      removeAria: "Remove command",
      actions: {
        run: "Run program",
        pause: "Pause",
        step: "Step",
        reset: "Reset",
        loadExample: "Load example",
        nextLevel: "Next challenge",
      },
      gridAria: "{cols}×{rows} exploration grid. Explorer at column {x}, row {y}.",
      stepBadge: "Step {step}/{total}",
      commandCountBadge: "{count} blocks",
      feedback: {
        ready:
          "Assemble commands, then choose Run program or Step to trace the path.",
        movedForward:
          "The explorer moved one cell forward along its current heading.",
        turnedLeft: "The explorer turned 90° left in place.",
        turnedRight: "The explorer turned 90° right in place.",
        ifWallTurned:
          "A wall is directly ahead, so the condition is TRUE — turning right 90°.",
        ifWallClear:
          "The cell ahead is open, so the condition is FALSE — keeping heading.",
        reachedGoal:
          "Goal reached in {steps} steps using {commands} command blocks.",
        hitWall:
          "Collided with a wall at the highlighted block. Add a turn or adjust the repeat count.",
        outOfBounds:
          "Moved outside the grid boundary. Check the heading and step count.",
        outOfCommands:
          "Ran out of commands before reaching the target. Add more steps.",
        stoppedEarly:
          "Stopped by the Stop command before reaching the target cell.",
        invalidCommand:
          "Detected an unsupported command — execution halted safely.",
        invalidRepeat: "Repeat count is outside the valid range (1–6).",
        tooManyCommands: "Exceeded the 14-command workspace limit.",
        stepLimit:
          "Reached the bounded step limit to prevent an infinite loop.",
        empty: "Add at least one command before running.",
      },
    },
    sensors: {
      scenarioLabel: "Test scenario",
      scenarios: {
        standard: "Standard (28 cm)",
        close: "Close trigger (15 cm)",
        clear: "Clear path",
      },
      codeHeading: "CONTROL LOGIC",
      distanceLabel: "Measured distance (simulated)",
      thresholdLabel: "Detection threshold",
      obstacleLabel: "Obstacle position",
      obstacleClear: "No obstacle",
      speedLabel: "Robot speed",
      unitCm: "cm (simulated)",
      dragHint: "Drag the obstacle or adjust the slider to test different distances.",
      stageAria:
        "Two-wheel educational robot sensing an obstacle at {distance} cm with threshold {threshold} cm.",
      actions: {
        start: "Start",
        pause: "Pause",
        resume: "Resume",
        step: "Step",
        reset: "Reset",
      },
      status: {
        idle: "Ready",
        running: "Moving forward",
        paused: "Paused",
        avoiding: "Turning away",
        turned: "Avoided obstacle",
        clear_end: "Clear lane finished",
      },
      feedback: {
        ready: "Adjust the threshold or obstacle position, then press Start.",
        movingForward:
          "Distance {distance} cm ≥ threshold {threshold} cm → else branch active: moving forward.",
        detectedObstacle:
          "Distance {distance} cm < threshold {threshold} cm → if branch triggered: stopping.",
        turningRight:
          "The robot detected an obstacle within the sensor range and is turning right.",
        turnedRight:
          "The robot detected an obstacle within the sensor range and changed direction.",
        clearComplete:
          "No obstacle detected in sensor range — the robot completed the clear lane safely.",
      },
    },
    algorithms: {
      groupSorting: "Sorting",
      groupSearching: "Searching",
      names: {
        bubble: "Bubble Sort",
        insertion: "Insertion Sort",
        selection: "Selection Sort",
        linear: "Linear Search",
        binary: "Binary Search",
      },
      descriptions: {
        bubble:
          "Compares adjacent elements and swaps them whenever the left item is larger than the right.",
        insertion:
          "Takes each key in turn, shifts larger sorted items right, and inserts it in order.",
        selection:
          "Scans the unsorted region for the minimum value and swaps it into the next slot.",
        linear:
          "Inspects elements one by one from left to right until the target is matched or exhausted.",
        binary:
          "Binary Search discards half of the search range after each comparison. Input data must be sorted first.",
      },
      sortedRequirement: "Requires ascending sorted data",
      autoSortedNotice:
        "Input values were automatically sorted ascending so Binary Search operates validly.",
      dataPresetLabel: "Sample dataset",
      dataPresets: {
        balanced: "Varied",
        nearlySorted: "Nearly sorted",
        reversed: "Reversed",
        duplicates: "Duplicates",
      },
      targetLabel: "Search target",
      targetMissingOption: "Missing (99)",
      speedLabel: "Speed",
      actions: {
        run: "Run",
        pause: "Pause",
        resume: "Resume",
        stepBack: "Back",
        stepForward: "Step",
        reset: "Reset",
        regenerate: "New data",
      },
      stats: {
        step: "Step",
        comparisons: "Comparisons",
        swaps: "Swaps",
        writes: "Writes / Shifts",
        interval: "Interval",
      },
      complexityTitle: "Theoretical complexity",
      complexityLabels: {
        best: "Best",
        average: "Average",
        worst: "Worst",
        space: "Space",
      },
      legend: {
        compare: "C · Comparing",
        swap: "S · Swapping / Writing",
        marker: "M · Min / Mid / Key",
        done: "✓ · Sorted / Found",
      },
      notes: {
        ready:
          "Choose Run or Step to inspect each real operation recorded by the algorithm.",
        comparePair: "Comparing adjacent elements {a} and {b}.",
        swapPair: "Because {a} > {b}, swapping these two elements.",
        earlyExit:
          "No swaps occurred during the pass — the array is already sorted, exiting early.",
        pickKey:
          "Selected key = {key} at index {index} to insert into the sorted left portion.",
        compareKey: "Comparing {a} against key {key}.",
        shiftRight: "Shifting {val} one position right to make room for the key.",
        insertKey: "Inserted key {key} at index {pos}.",
        initMin: "Assuming temporary minimum {val} at index {pos}.",
        newMin: "Found a smaller value: updated minimum to {val}.",
        compareMin: "Checked {candidate} — not smaller than current minimum ({val}).",
        swapMin: "Moved minimum value {val} into sorted index {pos}.",
        done: "Sorting complete — all values are in ascending order.",
        searchReady: "Ready to scan sequentially for target {target}.",
        binaryReady: "Ready to search sorted array for target {target}.",
        linearMiss:
          "Index [{index}] holds {val} ≠ {target} — advancing to the next element.",
        binaryGoRight:
          "Midpoint [{mid}] = {val} < {target} → discarding left half, searching right.",
        binaryGoLeft:
          "Midpoint [{mid}] = {val} > {target} → discarding right half, searching left.",
        foundAt: "Found target {target} at index [{index}].",
        notFound: "Target {target} is not present in the array (returned -1).",
      },
    },
    ai: {
      intro:
        "A new data point can be classified using the known examples closest to it.",
      methodNote:
        "This is one introductory classification method (k-Nearest Neighbors) computed purely with local math — not all AI systems work this way, and no external API is called.",
      formulaTitle: "2D Euclidean distance",
      formulaExpr: "d(q, pᵢ) = √((x_q − xᵢ)² + (y_q − yᵢ)²)",
      formulaLegend:
        "q is the query point · pᵢ is a labeled sample (Group A or B) · pick the k points with smallest d.",
      modeLabel: "Coordinate field interaction mode",
      modes: {
        query: "Move Query Q",
        addA: "Add Group A (●)",
        addB: "Add Group B (◆)",
      },
      kLabel: "Neighbors (k)",
      datasetLabel: "Synthetic preset",
      datasets: {
        clusters: "Separated clusters",
        boundary: "Near boundary",
      },
      actions: {
        reset: "Reset preset",
        clear: "Clear all points",
        addQuickA: "+1 Group A",
        addQuickB: "+1 Group B",
        nudgeLeft: "Q left",
        nudgeRight: "Q right",
        nudgeUp: "Q up",
        nudgeDown: "Q down",
      },
      plotAria:
        "k-NN coordinate field with {total} samples. Query point Q at ({x}, {y}). Current prediction: {prediction}.",
      groupA: "Group A (●)",
      groupB: "Group B (◆)",
      queryLabel: "Query point Q (◎)",
      predictionHeading: "Local classification output",
      predictionA: "Predicted: Group A (●)",
      predictionB: "Predicted: Group B (◆)",
      predictionTie: "Vote tie between Group A and Group B",
      predictionNone: "Not enough samples to classify",
      voteProportionLabel: "Voting proportion across {k} nearest neighbors",
      insufficientNotice:
        "Available samples ({total}) are fewer than k = {requestedK}. Classifying with {effectiveK} available point(s) — add more samples to test.",
      emptyNotice:
        "The field has no samples yet. Add Group A / Group B points or click Reset preset.",
      neighborsHeading: "{k} nearest neighbors",
      samplesCounter: "{total}/{max} samples",
      privacyNote:
        "100% local browser calculation · No uploads · No external AI calls.",
    },
    roadmap: {
      kicker: "03 / LEARNING JOURNEY & SUBJECTS",
      heading: "How programming thinking progresses.",
      lead: "An illustrative pathway showing how learners across the 4–18 age range move from visual sequencing toward web development, algorithms and introductory AI/Robotics.",
      disclaimer:
        "Illustrative educational progression — not presented as an official employer-mandated age syllabus.",
      stageNavAria: "Programming learning journey stages",
      exploreLabel: "What learners explore",
      conceptLabel: "Core concept",
      projectLabel: "Illustrative original project",
      tryInLab: "Try matching lab above",
      stages: [
        {
          id: "thinking",
          code: "01",
          title: "Computational Thinking",
          explore:
            "Breaking tasks into ordered instructions, spotting repeating patterns and verifying predictions.",
          concept: "Sequencing, pattern recognition and testable step-by-step logic.",
          project: "Ordered geometric movement steps on a coordinate grid.",
          labTab: "visual",
        },
        {
          id: "visual-coding",
          code: "02",
          title: "Visual Programming",
          explore:
            "Building interactive logic with Scratch using events, loops, variables and conditionals.",
          concept: "Iteration, branching, event handling and block-level debugging.",
          project:
            "A compact keyboard-controlled mini game or interactive greeting scene.",
          labTab: "visual",
        },
        {
          id: "game-creation",
          code: "03",
          title: "Game & World Creation",
          explore:
            "Applying code inside Minecraft Education and structured curriculum content for Roblox Studio.",
          concept: "3D coordinates, rule systems, player state and event-driven scripting.",
          project: "A loop-generated puzzle structure or obstacle challenge world.",
          labTab: "visual",
        },
        {
          id: "web-dev",
          code: "04",
          title: "Web Development",
          explore:
            "Building structured sites from HTML, CSS and JavaScript fundamentals toward responsive interactive interfaces.",
          concept: "Semantic markup, responsive grid layout, DOM events and clean UI state.",
          project: "A personal profile site or lightweight browser utility.",
          labTab: "algorithms",
        },
        {
          id: "informatics",
          code: "05",
          title: "Algorithms & High School Informatics",
          explore:
            "Systematic practice in sorting, searching and Grade 11–12 Informatics exam preparation.",
          concept:
            "Algorithmic complexity, binary search, elementary sorting and edge cases.",
          project:
            "An interactive comparison counter for sorting and searching strategies.",
          labTab: "algorithms",
        },
        {
          id: "ai-robotics",
          code: "06",
          title: "AI & Robotics Exploration",
          explore:
            "Connecting distance sensors to conditional rules and seeing how simple classifiers use nearby labeled data.",
          concept:
            "Sensor thresholds, real-time decision branches and nearest-neighbor voting.",
          project:
            "An obstacle-avoidance rover demo and a 2D synthetic k-NN explorer.",
          labTab: "ai",
        },
      ],
    },
    courses: {
      heading: "Subjects & Verified Involvement",
      lead: "Distinguishing direct classroom delivery from curriculum authoring, teaching assistance and ongoing exploration.",
      filterAria: "Filter subjects by teaching involvement",
      filters: {
        all: "All",
        direct: "Direct teaching",
        curriculum: "Curriculum authoring",
        support: "Support & Research",
      },
      relationBadges: {
        direct: "Direct classroom teaching",
        curriculum: "Curriculum & slide authoring",
        assistance: "Assistance & demonstrations",
        research: "Research & exploration",
      },
      overviewLabel: "Topic overview",
      objectiveLabel: "Learning objective",
      conceptLabel: "Illustrative concept",
      items: [
        {
          id: "minecraft-edu",
          name: "Minecraft Education",
          relation: "direct",
          filterGroup: "direct",
          overview:
            "Directly teach computational thinking through structured building tasks and coding challenges inside block-based worlds.",
          objective:
            "Practice sequencing, loops, basic 3D coordinates and immediate visual verification.",
          concept: "Automated loop construction & problem decomposition.",
        },
        {
          id: "scratch",
          name: "Scratch",
          relation: "direct",
          filterGroup: "direct",
          overview:
            "Directly teach block-based programming fundamentals for younger learners and beginners.",
          objective:
            "Understand control flow, events, counters and systematic step-by-step debugging.",
          concept: "Loop blocks, conditionals and event triggers.",
        },
        {
          id: "intro-ai",
          name: "Introductory Coding & AI",
          relation: "direct",
          filterGroup: "direct",
          overview:
            "Introduce foundational ideas about data and AI literacy inside coding lessons and educational materials.",
          objective:
            "Understand how labeled examples, features and simple rules influence classification.",
          concept: "2D nearest-neighbor classification & sample distribution.",
        },
        {
          id: "robotics-support",
          name: "Robotics Education Support",
          relation: "assistance",
          filterGroup: "support",
          overview:
            "Support robotics classes and assist hands-on demonstration sessions.",
          objective:
            "Connect conditional logic to simulated or classroom sensor thresholds and motion.",
          concept: "Distance thresholds & feedback control branches.",
        },
        {
          id: "roblox-studio",
          name: "Roblox Studio",
          relation: "curriculum",
          filterGroup: "curriculum",
          overview:
            "Develop curricula, lesson plans and structured exercises covering level building and introductory scripting.",
          objective:
            "Learn interactive scripting structure, object properties and basic game logic.",
          concept: "Collision events, state variables and level rules.",
        },
        {
          id: "web-dev",
          name: "Web Development (Basic → Advanced)",
          relation: "curriculum",
          filterGroup: "curriculum",
          overview:
            "Author curricula, lesson decks and hands-on guides spanning HTML/CSS/JavaScript fundamentals to advanced front-end layouts.",
          objective:
            "Build accessible, responsive pages with predictable event-driven behavior.",
          concept: "Semantic HTML, CSS layout systems and DOM state.",
        },
        {
          id: "highschool-cs",
          name: "High School Informatics (Grades 11–12 & Exam Prep)",
          relation: "curriculum",
          filterGroup: "curriculum",
          overview:
            "Prepare structured curricula, lesson plans and slide decks for Grade 11–12 Informatics and Vietnamese high school graduation exam preparation.",
          objective:
            "Strengthen algorithmic reasoning, searching, sorting and boundary-case verification.",
          concept: "Bubble / Insertion / Selection Sort & Binary Search.",
        },
        {
          id: "game-research",
          name: "Game Programming Exploration",
          relation: "research",
          filterGroup: "support",
          overview:
            "Research teaching approaches and concise classroom examples for introductory game programming.",
          objective:
            "Identify compact projects that explain game loops and coordinates without overwhelming beginners.",
          concept: "Frame loops, 2D coordinates and testable game rules.",
        },
      ],
    },
    experience: {
      kicker: "04 / TEACHING EXPERIENCE & APPROACH",
      heading: "Verified role & classroom approach.",
      roleBadge: "Ongoing · Part-time",
      roleTitle: "Programming Instructor",
      roleMeta: "KIDS Department · Education Company · Sep 2026 — Present",
      privacyNote:
        "Employer name, internal teaching slides, lesson plans and classroom student information are kept private.",
      ageStatLabel: "Student age range",
      responsibilitiesHeading: "Core responsibilities",
      methodHeading: "Personal teaching approach",
      methodNote:
        "A practical personal sequence I use to help students test and understand ideas (not an accredited pedagogical framework).",
      methodSteps: [
        {
          code: "01",
          title: "Discover",
          detail:
            "Start with a visual question or live experiment that invites curiosity before introducing formal terms.",
        },
        {
          code: "02",
          title: "Observe",
          detail:
            "Make a prediction first, then watch each execution step to see exactly what changes.",
        },
        {
          code: "03",
          title: "Practice",
          detail:
            "Adjust parameters, reorder commands or test new inputs directly on focused exercises.",
        },
        {
          code: "04",
          title: "Refine",
          detail:
            "When the output differs from expectation, change one variable at a time to identify why.",
        },
        {
          code: "05",
          title: "Create",
          detail:
            "Apply the rule just learned to build a personal variation — a pattern, solution or mini simulation.",
        },
      ],
    },
    closing: {
      kicker: "05 / CREATIVE CONTINUITY",
      heading: "Code is another way to create.",
      body: "From a rotational loop to generative geometry, programming connects technical precision with rhythm, visual framing and creative expression.",
      chain: ["Programming", "Mathematics", "Generative Art", "Creative Expression"],
      links: {
        creative: "Explore Creative Arts & Music",
        robotics: "Visit Robotics",
        development: "Visit Development",
        contact: "Collaborate on Teaching",
      },
    },
  },
};

export function getTeachingLabLocale(lang = "vi") {
  return lang === "en" ? TEACHING_LAB_LOCALES.en : TEACHING_LAB_LOCALES.vi;
}
