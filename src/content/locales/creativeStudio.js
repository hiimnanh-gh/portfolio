/**
 * Route-scoped bilingual localization dictionary exclusively for the lazy-loaded
 * `/creative` experience. Keeps the Homepage startup JS bundle lean while
 * guaranteeing 100% VI <-> EN parity (verified by scripts/test-creative-engines.mjs).
 */

export const CREATIVE_STUDIO_LOCALES = {
  vi: {
    hero: {
      kicker: "05 / NGOÀI DÒNG MÃ",
      titleLine1: "Nhịp điệu",
      titleLine2: "& ánh sáng.",
      intro:
        "Ngoài những dòng code, tôi chơi guitar, piano, hát cùng ban nhạc và khám phá cách kể chuyện bằng hình ảnh, âm thanh và ánh sáng.",
      sceneCaption:
        "Minh họa biên tập sân thượng Hà Nội lúc chạng vạng — không phải ảnh chụp cá nhân. Di chuột qua khung cảnh để đổi hướng chùm đèn sân khấu.",
      readoutLocation: "HÀ NỘI · CHẠNG VẠNG",
      readoutAspect: "16:9 · TUNGSTEN",
      spotToggleOn: "Ánh đèn sân khấu: Bật",
      spotToggleOff: "Ánh đèn sân khấu: Dịu",
      chaptersAria: "Chuyển nhanh tới từng chuyên mục nghệ thuật",
      chapters: [
        { id: "music-studio", code: "01", label: "Âm nhạc" },
        { id: "photography-lab", code: "02", label: "Nhiếp ảnh" },
        { id: "cinematography-studio", code: "03", label: "Điện ảnh" },
        { id: "creative-journey", code: "04", label: "Hành trình" },
      ],
    },
    music: {
      kicker: "01 / PHÒNG THU TƯƠNG TÁC",
      heading: "Âm nhạc là một ngôn ngữ khác.",
      lead: "Thử chơi từng nốt piano, gảy 6 dây guitar mộc/điện hoặc gõ nhịp trên cajón bằng trình tổng hợp Web Audio cục bộ. Âm thanh chỉ kích hoạt khi bạn chủ động bật.",
      selectorAria: "Chọn nhạc cụ trong phòng thu",
      instruments: {
        piano: { code: "01", label: "Piano" },
        acoustic: { code: "02", label: "Guitar mộc" },
        electric: { code: "03", label: "Guitar điện" },
        cajon: { code: "04", label: "Cajón" },
      },
      audio: {
        enablePrompt: "Bật âm thanh nhạc cụ",
        enabledBadge: "Âm thanh đang bật",
        mutedBadge: "Đang tắt tiếng",
        globalMutedHint:
          "Âm thanh giao diện toàn trang đang tắt. Bạn có thể bật riêng âm thanh nhạc cụ tại đây bất cứ lúc nào.",
        unavailable:
          "Trình duyệt không hỗ trợ Web Audio API. Bạn vẫn có thể xem tần số và phản hồi trực quan khi bấm phím.",
        volumeLabel: "Âm lượng",
        mute: "Tắt tiếng",
        unmute: "Mở tiếng",
        allNotesOff: "Dừng mọi nốt",
        noAutoplayNote:
          "Không tự động phát nhạc nền · Không dùng micro · Tổng hợp hoàn toàn cục bộ trên trình duyệt.",
      },
      visualizer: {
        aria: "Đồ thị phản hồi âm thanh trực tiếp cho nhạc cụ",
        modeAria: "Chọn chế độ hiển thị sóng âm",
        modes: {
          waveform: "Sóng âm",
          spectrum: "Phổ tần số",
          ribbon: "Dải harmonic",
        },
        liveLabel: "Tín hiệu Web Audio trực tiếp",
        mutedLabel: "Chế độ trực quan theo phím (Đang tắt tiếng)",
        idleLabel: "Sẵn sàng — nhấn phím hoặc gảy dây để kích hoạt",
        noteReadout: "Nốt gần nhất",
      },
      piano: {
        aria: "Đàn piano tương tác",
        octaveDown: "Quãng 8 xuống",
        octaveUp: "Quãng 8 lên",
        octaveBadge: "Quãng {octave}",
        sustain: "Ngân tiếng (Sustain)",
        showLabels: "Hiện tên nốt",
        keyboardMode: "Chơi bằng phím máy tính (A–K)",
        keyboardHint:
          "Khi bật, dùng hàng phím A S D F G H J K (phím trắng) và W E T Y U (phím đen) — không ảnh hưởng phím tắt trình duyệt.",
      },
      guitar: {
        aria: "Cần đàn guitar 6 dây chuẩn E A D G B E",
        tuningLabel: "Dây chuẩn: E2 · A2 · D3 · G3 · B3 · E4",
        timbreLabel: "Chất âm",
        acousticLabel: "Acoustic",
        electricLabel: "Electric",
        chordsLabel: "Thế hợp âm minh họa",
        strumDown: "Quạt xuống (Strum)",
        clearFrets: "Thả dây buông",
        hint: "Bấm ô ngăn để chọn nốt, bấm tên dây hoặc vuốt qua các dây để gảy. Các thế bấm chỉ mang tính minh họa giáo dục.",
        fretLabel: "Ngăn {fret}",
        openString: "Buông",
        stringAria: "Gảy dây {number} nốt {note}",
      },
      cajon: {
        aria: "Mặt trống cajón 3 vùng đánh và bộ gõ nhịp",
        zones: {
          bass: { title: "Bass", subtitle: "Âm trầm giữa mặt trống", shortcut: "Phím Z" },
          tone: { title: "Tone", subtitle: "Âm gỗ trung phía trên", shortcut: "Phím X" },
          slap: { title: "Slap", subtitle: "Âm tát sắc ở hai góc trên", shortcut: "Phím C" },
        },
        sequencerHeading: "Bộ xếp nhịp 8 bước (tự tạo)",
        tempoLabel: "Nhịp độ (BPM)",
        play: "Phát nhịp",
        pause: "Tạm dừng",
        clear: "Xóa lưới",
        sampleBeat: "Nạp nhịp cơ bản",
        emptyHint:
          "Lưới khởi đầu trống — bấm các ô bên dưới hoặc chọn Nạp nhịp cơ bản rồi nhấn Phát nhịp.",
        stepAria: "Bước {step} cho vùng {zone}",
      },
      backgroundNote:
        "Hiện tập trung chơi nhạc cụ, hát, phối khí cơ bản và biểu diễn trực tiếp (từng tham gia sân khấu sinh viên tại NEU, BK) — chưa phát hành bản thu âm hay đĩa nhạc cá nhân.",
    },
    photography: {
      kicker: "02 / NHIẾP ẢNH & MÔ PHỎNG MÁY ẢNH",
      heading: "Ánh sáng, độ sâu trường ảnh & khung hình.",
      lead: "Khám phá mối quan hệ giữa khẩu độ, tốc độ màn trập, ISO và tiêu cự qua mô phỏng quang học phân lớp theo chiều sâu.",
      formulaTitle: "Mô hình phơi sáng tương đối (giản lược giáo dục)",
      formulaExpr: "E_rel ∝ (t · ISO) / N²",
      formulaLegend:
        "t là thời gian phơi sáng (giây) · ISO là độ nhạy sáng · N là trị số khẩu độ f/N.",
      modeLabel: "Chế độ khám phá",
      modes: {
        manual: "Tự chỉnh toàn bộ",
        aperture: "Tập trung Khẩu độ",
        shutter: "Tập trung Tốc độ",
        iso: "Tập trung ISO",
      },
      controls: {
        aperture: "Khẩu độ (f-stop)",
        shutter: "Tốc độ màn trập",
        iso: "ISO",
        focalLength: "Tiêu cự (cắt khung tại vị trí cố định)",
        aspect: "Tỷ lệ khung hình",
        guide: "Lưới bố cục",
        guides: {
          none: "Tắt",
          thirds: "1/3",
          crosshair: "Tâm",
          safe: "Khung an toàn",
        },
        reset: "Đặt lại thông số",
      },
      readout: {
        ev: "Phơi sáng (EV)",
        dof: "Độ mờ hậu cảnh",
        motion: "Vệt chuyển động",
        grain: "Nhiễu hạt ISO",
        states: {
          under: "Thiếu sáng",
          balanced: "Cân bằng",
          over: "Dư sáng",
        },
      },
      feedback: {
        apertureWide:
          "Khẩu độ lớn hơn giúp thu nhiều ánh sáng và làm mờ hậu cảnh rõ hơn trong điều kiện mô phỏng này.",
        apertureNarrow:
          "Khẩu độ khép nhỏ giúp hậu cảnh và tiền cảnh rõ nét hơn nhưng giảm lượng ánh sáng đi vào cảm biến.",
        shutterSlow:
          "Tốc độ màn trập chậm thu nhiều sáng hơn nhưng tạo vệt chuyển động trên chủ thể đang di chuyển.",
        shutterFast:
          "Tốc độ màn trập nhanh đóng băng chuyển động sắc nét nhưng cần mở khẩu hoặc tăng ISO để bù sáng.",
        isoHigh:
          "ISO cao nâng độ sáng hiển thị khi thiếu sáng nhưng làm tăng hạt nhiễu số trên vùng tối.",
        focalNote:
          "Lưu ý: đổi tiêu cự tại vị trí cố định chỉ thu hẹp góc nhìn, khác với việc di chuyển máy ảnh làm thay đổi phối cảnh vật lý.",
      },
      sceneAria:
        "Cảnh minh họa nhiều lớp chiều sâu mô phỏng khẩu độ f/{aperture}, tốc độ {shutter}, ISO {iso}, tiêu cự {focal}mm.",
      contactSheet: {
        heading: "Tờ tiếp xúc & Thiết bị thực hành",
        lead: "Bộ sưu tập ảnh cá nhân chưa được công bố đầy đủ trong phiên bản này. Các tư liệu minh họa dưới đây được gắn nhãn minh bạch và sẵn sàng mở rộng ảnh đã duyệt ở đợt tiếp theo.",
        interestsLabel: "Chủ đề yêu thích",
        gearLabel: "Thiết bị & Hậu kỳ",
        openLightbox: "Xem phóng lớn",
        closeLightbox: "Đóng xem phóng lớn",
        illustrationBadge: "Minh họa biên tập",
      },
    },
    cinematography: {
      kicker: "03 / ĐIỆN ẢNH, ÁNH SÁNG 3 ĐIỂM & CHỈNH MÀU",
      heading: "Kể chuyện bằng hướng sáng và sắc độ.",
      lead: "Tái hiện tư duy của Gaffer & quay phim: bật tắt từng nguồn sáng Key, Fill, Back trên hình khối có pháp tuyến bề mặt thực, sau đó so sánh Trước / Sau khi chỉnh màu.",
      presetsLabel: "Bối cảnh ánh sáng",
      presets: {
        natural: "Tự nhiên",
        goldenHour: "Giờ vàng",
        studio: "Studio",
        noir: "Đen trắng",
        neon: "Ánh sáng màu",
      },
      framingLabel: "Khung hình điện ảnh",
      viewLabel: "Góc quan sát",
      views: {
        camera: "Góc máy quay",
        diagram: "Sơ đồ bố trí đèn",
      },
      lights: {
        key: { name: "Key Light (Đèn chính)", role: "Quyết định hướng sáng chủ đạo, khối nổi và bóng đổ chính." },
        fill: { name: "Fill Light (Đèn bù)", role: "Làm dịu vùng tối đối diện đèn chính, điều chỉnh độ tương phản." },
        back: { name: "Back / Rim Light (Đèn viền)", role: "Tách chủ thể khỏi phông nền bằng viền sáng ở cạnh khối." },
      },
      controls: {
        enabled: "Bật nguồn đèn",
        intensity: "Cường độ",
        angle: "Góc chiếu đèn chính",
        tempK: "Nhiệt độ màu (K)",
        rimAccent: "Sắc đèn viền",
        accents: {
          tungsten: "Tungsten ấm",
          cyan: "Cyan lạnh",
          rose: "Hồng sân khấu",
          violet: "Tím",
        },
        reset: "Đặt lại ánh sáng",
      },
      diagram: {
        aria: "Sơ đồ từ trên xuống hiển thị vị trí Chủ thể, Máy quay, Key Light, Fill Light và Back Light",
        subject: "CHỦ THỂ",
        camera: "MÁY QUAY",
        key: "KEY",
        fill: "FILL",
        back: "BACK",
        ratioLabel: "Tỷ lệ Key : Fill",
      },
      simNotice: "Mô phỏng chiếu sáng 3D cục bộ — không truy cập camera thiết bị.",
      sceneAria:
        "Khung cảnh tĩnh vật khối kiến trúc được chiếu sáng bằng hệ đèn 3 điểm theo chế độ {preset}.",
      grading: {
        heading: "Chỉnh màu Trước / Sau (Color Grading)",
        lead: "Kéo thanh chia hoặc dùng phím mũi tên trái/phải để đối chiếu khung hình gốc và sắc độ sau chỉnh màu.",
        looksLabel: "Sắc độ nguyên bản",
        looks: {
          neutral: "Trung tính",
          warmFilm: "Phim ấm",
          coolNight: "Đêm lạnh",
          softMatte: "Mờ dịu",
          highContrast: "Tương phản cao",
          monochrome: "Đơn sắc",
        },
        compareAria: "Vị trí thanh so sánh ảnh gốc và ảnh đã chỉnh màu",
        originalBtn: "Chỉ xem Gốc",
        splitBtn: "Chia đôi 50/50",
        gradedBtn: "Chỉ xem Đã chỉnh",
        originalTag: "GỐC",
        gradedTag: "ĐÃ CHỈNH MÀU",
        sliders: {
          exposure: "Phơi sáng",
          contrast: "Tương phản",
          saturation: "Độ bão hòa",
          temperature: "Nhiệt độ màu",
          shadowTint: "Ám vùng tối",
          highlightTint: "Ám vùng sáng",
        },
        reset: "Khôi phục màu gốc",
      },
    },
    journey: {
      kicker: "04 / HÀNH TRÌNH NGHỆ THUẬT",
      heading: "Từ phím đàn đầu tiên đến ánh sáng phim trường.",
      story:
        "Tôi bắt đầu với piano, sau đó tìm thấy thêm những cách thể hiện khác qua guitar, sân khấu và máy ảnh. Trên phim trường, tôi được trải nghiệm cách ánh sáng, góc máy và chuyển động cùng tạo nên một khung hình.",
      milestones: [
        {
          year: "2015",
          tag: "ÂM NHẠC",
          title: "Bắt đầu với Piano",
          detail:
            "Làm quen với nhạc lý, hòa âm và cách kể cảm xúc bằng phím đàn — nền tảng cảm âm theo suốt hành trình sáng tạo.",
        },
        {
          year: "2017",
          tag: "NHIẾP ẢNH",
          title: "Cầm máy ảnh từ thời phổ thông",
          detail:
            "Thực hành chụp chân dung, tĩnh vật, thể thao, kiến trúc, phong cảnh rồi dần mở rộng sang sân khấu và ảnh hậu trường.",
        },
        {
          year: "2021",
          tag: "NHẠC CỤ",
          title: "Mở rộng sang Guitar Acoustic & Electric",
          detail:
            "Chơi cả guitar mộc lẫn guitar điện, kết hợp hát, cajón, phối khí cơ bản trên FL Studio / BandLab và biểu diễn cùng ban nhạc.",
        },
        {
          year: "2023",
          tag: "ĐIỆN ẢNH",
          title: "Tham gia các đoàn phim sinh viên",
          detail:
            "Trải nghiệm trực tiếp vai trò Gaffer (ánh sáng), Assistant Camera, Camera Operator, chụp hậu trường và dựng phim bằng Premiere Pro, After Effects, DaVinci Resolve.",
        },
        {
          year: "2026",
          tag: "DẪN DẮT",
          title: "Chủ nhiệm câu lạc bộ âm nhạc sinh viên",
          detail:
            "Điều phối hoạt động, hỗ trợ tập luyện, đào tạo thành viên và phối hợp tổ chức các chương trình biểu diễn (quy mô khoảng 17–20 thành viên).",
        },
      ],
      leadershipHeading: "Vai trò dẫn dắt & hoạt động cộng đồng",
      leadershipPrivacy:
        "Thông tin định danh câu lạc bộ, thành viên và tư liệu sản xuất nội bộ được giữ chung theo nguyên tắc riêng tư.",
      interestsHeading: "Sở thích ngoài giờ làm việc",
      filmToolsHeading: "Vai trò & công cụ hậu kỳ phim",
    },
    closing: {
      kicker: "05 / TIẾP NỐI HÀNH TRÌNH",
      heading: "Muốn biết thêm về tôi? Hoặc cùng tạo nên điều gì đó.",
      body: "Kỹ thuật phần mềm mang lại cấu trúc chính xác; âm nhạc, nhiếp ảnh và điện ảnh nuôi dưỡng cảm nhận về nhịp điệu, ánh sáng và trải nghiệm con người.",
      links: {
        about: "Xem trang Giới thiệu",
        contact: "Kết nối & Hợp tác",
        teaching: "Quay lại trang Giảng dạy",
        development: "Xem dự án Lập trình",
      },
    },
  },
  en: {
    hero: {
      kicker: "05 / BEYOND THE CODE",
      titleLine1: "Rhythm",
      titleLine2: "& light.",
      intro:
        "Beyond code, I play guitar and piano, sing with other musicians, and explore storytelling through images, sound and light.",
      sceneCaption:
        "Editorial Hanoi twilight rooftop illustration — not a personal photograph. Move your pointer across the frame to steer the warm stage spotlight.",
      readoutLocation: "HANOI · TWILIGHT",
      readoutAspect: "16:9 · TUNGSTEN",
      spotToggleOn: "Stage spotlight: Active",
      spotToggleOff: "Stage spotlight: Soft",
      chaptersAria: "Jump to creative chapters",
      chapters: [
        { id: "music-studio", code: "01", label: "Music" },
        { id: "photography-lab", code: "02", label: "Photography" },
        { id: "cinematography-studio", code: "03", label: "Cinematography" },
        { id: "creative-journey", code: "04", label: "Journey" },
      ],
    },
    music: {
      kicker: "01 / INTERACTIVE MUSIC STUDIO",
      heading: "Music is another language.",
      lead: "Play individual piano notes, pluck six acoustic or electric guitar strings, or tap cajón rhythms powered by a local Web Audio synthesizer. Sound activates only on your explicit action.",
      selectorAria: "Select studio instrument",
      instruments: {
        piano: { code: "01", label: "Piano" },
        acoustic: { code: "02", label: "Acoustic Guitar" },
        electric: { code: "03", label: "Electric Guitar" },
        cajon: { code: "04", label: "Cajón" },
      },
      audio: {
        enablePrompt: "Enable instrument audio",
        enabledBadge: "Audio active",
        mutedBadge: "Muted",
        globalMutedHint:
          "Global interface cues are currently muted. You can explicitly enable instrument sound here whenever you wish.",
        unavailable:
          "Web Audio API is unavailable in this browser. You can still inspect note frequencies and visual feedback.",
        volumeLabel: "Volume",
        mute: "Mute",
        unmute: "Unmute",
        allNotesOff: "Stop all notes",
        noAutoplayNote:
          "No background autoplay · No microphone access · 100% procedural synthesis in your browser.",
      },
      visualizer: {
        aria: "Live instrument audio visualization",
        modeAria: "Select audio visualization mode",
        modes: {
          waveform: "Waveform",
          spectrum: "Spectrum",
          ribbon: "Harmonic ribbon",
        },
        liveLabel: "Live Web Audio signal",
        mutedLabel: "Input-reactive visual (Muted)",
        idleLabel: "Ready — press a key or pluck a string to play",
        noteReadout: "Last note",
      },
      piano: {
        aria: "Interactive digital piano",
        octaveDown: "Octave down",
        octaveUp: "Octave up",
        octaveBadge: "Octave {octave}",
        sustain: "Sustain",
        showLabels: "Note labels",
        keyboardMode: "Computer keyboard play (A–K)",
        keyboardHint:
          "When active, use A S D F G H J K (white keys) and W E T Y U (black keys) — browser shortcuts remain untouched.",
      },
      guitar: {
        aria: "Interactive 6-string guitar fretboard in standard E A D G B E tuning",
        tuningLabel: "Standard tuning: E2 · A2 · D3 · G3 · B3 · E4",
        timbreLabel: "Timbre",
        acousticLabel: "Acoustic",
        electricLabel: "Electric",
        chordsLabel: "Educational chord shapes",
        strumDown: "Strum down",
        clearFrets: "Open strings",
        hint: "Select fret positions, click any string or drag across strings to strum. Isolated shapes are for educational reference only.",
        fretLabel: "Fret {fret}",
        openString: "Open",
        stringAria: "Pluck string {number} playing {note}",
      },
      cajon: {
        aria: "Three-zone cajón percussion surface and rhythm sequencer",
        zones: {
          bass: { title: "Bass", subtitle: "Deep low-end center strike", shortcut: "Key Z" },
          tone: { title: "Tone", subtitle: "Warm upper wooden resonance", shortcut: "Key X" },
          slap: { title: "Slap", subtitle: "Crisp top-corner snap", shortcut: "Key C" },
        },
        sequencerHeading: "8-step rhythm builder (user-controlled)",
        tempoLabel: "Tempo (BPM)",
        play: "Play pattern",
        pause: "Pause",
        clear: "Clear grid",
        sampleBeat: "Load basic groove",
        emptyHint:
          "Starts empty — toggle steps below or load a basic educational groove, then press Play pattern.",
        stepAria: "Step {step} for {zone}",
      },
      backgroundNote:
        "Focused on playing instruments, singing, arrangement practice and live student performances (including NEU and BK contexts) — no released personal discography.",
    },
    photography: {
      kicker: "02 / PHOTOGRAPHY & CAMERA LAB",
      heading: "Light, depth of field & framing.",
      lead: "Explore how aperture, shutter speed, ISO and focal length work together through an original multi-depth optical simulation.",
      formulaTitle: "Simplified educational exposure model",
      formulaExpr: "E_rel ∝ (t · ISO) / N²",
      formulaLegend:
        "t is shutter duration (seconds) · ISO is sensitivity · N is the aperture f-number.",
      modeLabel: "Exploration mode",
      modes: {
        manual: "Full manual",
        aperture: "Focus: Aperture",
        shutter: "Focus: Shutter",
        iso: "Focus: ISO",
      },
      controls: {
        aperture: "Aperture (f-stop)",
        shutter: "Shutter speed",
        iso: "ISO",
        focalLength: "Focal length (fixed-position framing)",
        aspect: "Aspect ratio",
        guide: "Composition guide",
        guides: {
          none: "Off",
          thirds: "Thirds",
          crosshair: "Center",
          safe: "Safe area",
        },
        reset: "Reset camera",
      },
      readout: {
        ev: "Exposure (EV)",
        dof: "Background blur",
        motion: "Motion streak",
        grain: "ISO grain",
        states: {
          under: "Underexposed",
          balanced: "Balanced",
          over: "Overexposed",
        },
      },
      feedback: {
        apertureWide:
          "A wider aperture lets in more light and produces stronger background blur in this simplified simulation.",
        apertureNarrow:
          "Stopping down keeps foreground and background sharper while reducing incoming light.",
        shutterSlow:
          "A slower shutter admits more light while introducing visible motion streak on the moving subject.",
        shutterFast:
          "A faster shutter freezes motion cleanly while requiring wider aperture or higher ISO to balance exposure.",
        isoHigh:
          "Higher ISO raises displayed brightness in dim conditions while introducing visible digital grain.",
        focalNote:
          "Note: changing focal length from a fixed position narrows the field of view rather than altering physical camera perspective.",
      },
      sceneAria:
        "Multi-depth illustrative scene demonstrating aperture f/{aperture}, shutter {shutter}, ISO {iso} and {focal}mm framing.",
      contactSheet: {
        heading: "Contact Sheet & Practice Gear",
        lead: "A complete personal photography collection has not been published yet. Approved editorial artwork is clearly labeled below, and the media schema is ready for future owner-approved photos.",
        interestsLabel: "Subjects explored",
        gearLabel: "Cameras & post-processing",
        openLightbox: "Inspect full frame",
        closeLightbox: "Close full frame",
        illustrationBadge: "Editorial illustration",
      },
    },
    cinematography: {
      kicker: "03 / CINEMATOGRAPHY, LIGHTING & COLOR GRADING",
      heading: "Storytelling through light direction & tone.",
      lead: "Reflecting hands-on gaffer and camera-crew practice: shape Key, Fill and Back lights on normal-shaded 3D geometry, then compare Original vs Graded color looks.",
      presetsLabel: "Lighting presets",
      presets: {
        natural: "Natural",
        goldenHour: "Golden Hour",
        studio: "Studio",
        noir: "Noir",
        neon: "Neon",
      },
      framingLabel: "Cinematic framing",
      viewLabel: "View mode",
      views: {
        camera: "Camera view",
        diagram: "Lighting diagram",
      },
      lights: {
        key: { name: "Key Light", role: "Primary directional source shaping highlights and core shadows." },
        fill: { name: "Fill Light", role: "Lifts the shadow side to control scene contrast ratio." },
        back: { name: "Back / Rim Light", role: "Separates the subject silhouette from the backdrop edge." },
      },
      controls: {
        enabled: "Light enabled",
        intensity: "Intensity",
        angle: "Key light angle",
        tempK: "Color temperature (K)",
        rimAccent: "Rim accent hue",
        accents: {
          tungsten: "Warm tungsten",
          cyan: "Cool cyan",
          rose: "Stage rose",
          violet: "Violet",
        },
        reset: "Reset lights",
      },
      diagram: {
        aria: "Overhead lighting diagram showing Subject, Camera, Key Light, Fill Light and Back Light",
        subject: "SUBJECT",
        camera: "CAMERA",
        key: "KEY",
        fill: "FILL",
        back: "BACK",
        ratioLabel: "Key : Fill ratio",
      },
      simNotice: "Local procedural lighting simulation — no device camera access.",
      sceneAria:
        "Original sculptural still-life shaded with three-point lighting under the {preset} setup.",
      grading: {
        heading: "Before / After Color Grading",
        lead: "Drag the divider or use left/right arrow keys to compare the neutral frame with your graded look.",
        looksLabel: "Original looks",
        looks: {
          neutral: "Neutral",
          warmFilm: "Warm Film",
          coolNight: "Cool Night",
          softMatte: "Soft Matte",
          highContrast: "High Contrast",
          monochrome: "Monochrome",
        },
        compareAria: "Before and after color grading comparison split position",
        originalBtn: "Original only",
        splitBtn: "50 / 50 split",
        gradedBtn: "Graded only",
        originalTag: "ORIGINAL",
        gradedTag: "GRADED",
        sliders: {
          exposure: "Exposure",
          contrast: "Contrast",
          saturation: "Saturation",
          temperature: "Temperature",
          shadowTint: "Shadow tint",
          highlightTint: "Highlight tint",
        },
        reset: "Reset grade",
      },
    },
    journey: {
      kicker: "04 / CREATIVE JOURNEY",
      heading: "From the first piano keys to film-set lighting.",
      story:
        "I started with piano and later found other ways to express myself through guitar, live performance and photography. Working with student film crews introduced me to the relationship between lighting, camera movement and composition.",
      milestones: [
        {
          year: "2015",
          tag: "MUSIC",
          title: "Starting with Piano",
          detail:
            "Built musical foundation through chords, melody and harmony — shaping ear training and creative pacing ever since.",
        },
        {
          year: "2017",
          tag: "PHOTOGRAPHY",
          title: "Exploring Photography",
          detail:
            "Practiced portraits, objects, sports, architecture and landscapes before moving into live stage and behind-the-scenes coverage.",
        },
        {
          year: "2021",
          tag: "INSTRUMENTS",
          title: "Acoustic & Electric Guitar",
          detail:
            "Expanded into acoustic and electric guitar alongside singing, cajón, arrangement practice in FL Studio / BandLab and live band sets.",
        },
        {
          year: "2023",
          tag: "CINEMATOGRAPHY",
          title: "Student Film Crew Productions",
          detail:
            "Contributed as Gaffer, Assistant Camera, Camera Operator, behind-the-scenes photographer and editor using Premiere Pro, After Effects and DaVinci Resolve.",
        },
        {
          year: "2026",
          tag: "LEADERSHIP",
          title: "President of a Student Music Club",
          detail:
            "Coordinate rehearsals, mentor members, organize activities and plan live performances with a team of roughly 17–20 members.",
        },
      ],
      leadershipHeading: "Music leadership & community",
      leadershipPrivacy:
        "Specific club naming, member identities and private production files remain intentionally generalized for privacy.",
      interestsHeading: "Personal interests outside work",
      filmToolsHeading: "Film crew roles & post-production tools",
    },
    closing: {
      kicker: "05 / CONTINUE EXPLORING",
      heading: "Want to know more about me? Or build something together.",
      body: "Software engineering gives ideas structure; music, photography and cinematography sharpen my sense of rhythm, light and human experience.",
      links: {
        about: "Visit About page",
        contact: "Get in touch",
        teaching: "Return to Teaching",
        development: "Explore Development",
      },
    },
  },
};

export function getCreativeStudioLocale(lang = "vi") {
  return lang === "en" ? CREATIVE_STUDIO_LOCALES.en : CREATIVE_STUDIO_LOCALES.vi;
}
