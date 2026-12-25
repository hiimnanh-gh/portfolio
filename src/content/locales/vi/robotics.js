export const robotics = {
  kicker: "Ví dụ mô phỏng giảng dạy",
  titleLines: ["Robot dừng", "ở đâu?"],
  titleAria: "Robot dừng ở đâu?",
  subtitle:
    "Chọn ngưỡng cảm biến, chạy thử mô phỏng rồi so sánh khoảng cách còn lại với dự đoán của bạn.",
  codeRuleHeader: "Quy tắc điều khiển (giả mã minh họa)",
  codeRuleAria: "Đoạn mã điều kiện dừng của robot mô phỏng",
  branchStatus: {
    stopped: "Đã kích hoạt motor.stop()",
    paused: "Tạm dừng vòng lặp",
    braking: "Đang phanh đến ngưỡng",
    forward: "Đang chạy motor.forward()",
    standby: "Chờ chạy mô phỏng",
  },
  actions: {
    run: "Chạy thử",
    pause: "Tạm dừng",
    resume: "Tiếp tục",
    replay: "Thử lại",
    reset: "Đặt lại",
    resetTitle: "Đặt lại về mặc định (25 cm)",
    resetAria: "Đặt lại mô phỏng",
  },
  thresholdLabel: "Ngưỡng dừng",
  resultMatchTemplate:
    "Robot mô phỏng đã dừng cách vật cản {distance} cm, đúng với ngưỡng bạn đặt.",
  resultFallbackTemplate:
    "Robot mô phỏng đã dừng cách vật cản {distance} cm (ngưỡng đặt: {threshold} cm).",
  resultHint: "Hãy thử đổi ngưỡng dừng hoặc kéo vật cản để kiểm chứng lần nữa.",
  viewport: {
    states: {
      stopped: "ĐÃ DỪNG",
      paused: "TẠM DỪNG",
      braking: "ĐANG PHANH",
      running: "ĐANG CHẠY",
      ready: "SẴN SÀNG",
    },
    sensorName: "MÔ PHỎNG CẢM BIẾN KHOẢNG CÁCH",
    thresholdPrefix: "NGƯỠNG",
    startLabel: "XUẤT PHÁT",
    barrierAria: "Vị trí vật cản thử nghiệm (kéo ngang hoặc dùng phím mũi tên)",
    barrierTitle: "Kéo ngang để đổi khoảng cách vật cản",
  },
  graph: {
    title: "Đồ thị khoảng cách theo thời gian",
    elapsedAxis: "Thời gian mô phỏng (t)",
    ariaTemplate:
      "Đồ thị khoảng cách cảm biến mô phỏng theo thời gian với ngưỡng dừng {threshold} cm",
  },
};
