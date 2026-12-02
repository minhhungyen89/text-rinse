(function () {
  "use strict";

  const messages = {
    vi: {
      brand: "Văn Bản Sạch",
      brandTagline: "Tiện ích ngoại tuyến",
      eyebrow: "MIỄN PHÍ · MÃ NGUỒN MỞ · NGOẠI TUYẾN",
      heading: "Văn bản sạch, <span class=\"heading-accent\">đầu óc nhẹ.</span>",
      intro: "Dọn văn bản vừa sao chép từ web, PDF hay tài liệu. Mọi xử lý diễn ra ngay trong trình duyệt — nội dung không được tải lên máy chủ.",
      workspaceKicker: "BÀN LÀM VIỆC",
      workspaceTitle: "Làm sạch văn bản",
      paste: "Dán",
      clear: "Xóa",
      sourceLabel: "Văn bản gốc",
      sourcePlaceholder: "Dán văn bản vào đây…",
      optionsTitle: "Tùy chọn dọn dẹp",
      normalizeUnicode: "Chuẩn hóa Unicode",
      normalizeUnicodeHelp: "Gộp các ký tự có cùng cách hiển thị",
      removeInvisible: "Xóa ký tự ẩn",
      removeInvisibleHelp: "Bỏ zero-width space, BOM và dấu gạch mềm",
      normalizeSpaces: "Chuẩn hóa dấu cách",
      normalizeSpacesHelp: "Đổi khoảng trắng đặc biệt thành dấu cách thường",
      trimLineEnds: "Dọn cuối dòng",
      trimLineEndsHelp: "Xóa dấu cách thừa ở cuối mỗi dòng",
      collapseSpaces: "Gộp dấu cách lặp",
      collapseSpacesHelp: "Giữ nguyên tab và khoảng thụt đầu dòng",
      trimOuter: "Cắt khoảng trắng ngoài",
      trimOuterHelp: "Bỏ khoảng trắng ở đầu và cuối văn bản",
      resultLabel: "Kết quả",
      resultPlaceholder: "Văn bản đã làm sạch sẽ hiện ở đây…",
      copy: "Sao chép kết quả",
      download: "Tải .txt",
      statusReady: "Sẵn sàng — hãy dán văn bản để bắt đầu.",
      statusPasted: "Đã dán văn bản từ clipboard.",
      statusPasteDenied: "Trình duyệt không cho đọc clipboard. Bạn có thể dán bằng Ctrl+V vào ô văn bản.",
      statusCopied: "Đã sao chép kết quả.",
      statusCopyDenied: "Không sao chép được. Hãy chọn văn bản kết quả rồi nhấn Ctrl+C.",
      statusEmpty: "Chưa có nội dung để sao chép.",
      statusDownloaded: "Đã tải tệp văn bản.",
      statusCleared: "Đã xóa văn bản.",
      statusCleaned: "Đã cập nhật kết quả.",
      privacyTitle: "Riêng tư theo thiết kế",
      privacyCopy: "Ứng dụng không dùng máy chủ, không gửi văn bản đi đâu và không lưu nội dung vào bộ nhớ trình duyệt. Ký tự nối emoji và ký tự cần cho một số hệ chữ được giữ nguyên.",
      footerNote: "Dùng miễn phí, sửa thoải mái, chia sẻ lại.",
      switchLanguage: "Chuyển sang tiếng Anh",
      stats: "ký tự · dòng"
    },
    en: {
      brand: "Text Rinse",
      brandTagline: "Offline utility",
      eyebrow: "FREE · OPEN SOURCE · OFFLINE",
      heading: "Clean text, <span class=\"heading-accent\">clear mind.</span>",
      intro: "Tidy text copied from websites, PDFs, or documents. Everything runs in your browser — your text is never uploaded to a server.",
      workspaceKicker: "WORKSPACE",
      workspaceTitle: "Clean your text",
      paste: "Paste",
      clear: "Clear",
      sourceLabel: "Original text",
      sourcePlaceholder: "Paste text here…",
      optionsTitle: "Cleaning options",
      normalizeUnicode: "Normalize Unicode",
      normalizeUnicodeHelp: "Compose characters that have equivalent forms",
      removeInvisible: "Remove invisible characters",
      removeInvisibleHelp: "Remove zero-width spaces, BOM, and soft hyphens",
      normalizeSpaces: "Normalize special spaces",
      normalizeSpacesHelp: "Convert non-breaking spaces to regular spaces",
      trimLineEnds: "Trim line endings",
      trimLineEndsHelp: "Remove extra spaces at the end of each line",
      collapseSpaces: "Collapse repeated spaces",
      collapseSpacesHelp: "Tabs and leading indentation are preserved",
      trimOuter: "Trim outer whitespace",
      trimOuterHelp: "Remove whitespace at the start and end",
      resultLabel: "Result",
      resultPlaceholder: "Your cleaned text will appear here…",
      copy: "Copy result",
      download: "Download .txt",
      statusReady: "Ready — paste some text to get started.",
      statusPasted: "Text pasted from the clipboard.",
      statusPasteDenied: "Clipboard access was blocked. You can paste with Ctrl+V into the text box.",
      statusCopied: "Result copied.",
      statusCopyDenied: "Copy failed. Select the result and press Ctrl+C.",
      statusEmpty: "There is no text to copy yet.",
      statusDownloaded: "Text file downloaded.",
      statusCleared: "Text cleared.",
      statusCleaned: "Result updated.",
      privacyTitle: "Private by design",
      privacyCopy: "The app has no server, sends no text anywhere, and does not store your content in browser storage. Emoji joiners and characters needed by some writing systems are preserved.",
      footerNote: "Free to use, modify, and share.",
      switchLanguage: "Switch to Vietnamese",
      stats: "characters · lines"
    }
  };

  const source = document.getElementById("sourceText");
  const result = document.getElementById("resultText");
  const statusLine = document.getElementById("statusLine");
  const languageToggle = document.getElementById("languageToggle");
  let language = "vi";

  function currentMessages() {
    return messages[language];
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      if (messages[language][key]) {
        element.innerHTML = messages[language][key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-placeholder");
      if (messages[language][key]) {
        element.setAttribute("placeholder", messages[language][key]);
      }
    });
    languageToggle.textContent = language === "vi" ? "EN" : "VI";
    languageToggle.setAttribute("aria-label", currentMessages().switchLanguage);
    document.title = language === "vi" ? "Văn Bản Sạch — Text Rinse" : "Text Rinse — Clean text";
    updateStats();
  }

  function option(id) {
    return document.getElementById(id).checked;
  }

  function cleanText(value) {
    let text = value.replace(/\r\n?/g, "\n");

    if (option("normalizeUnicode") && typeof text.normalize === "function") {
      text = text.normalize("NFC");
    }
    if (option("normalizeSpaces")) {
      text = text.replace(/[\u00A0\u202F]/g, " ");
    }
    if (option("removeInvisible")) {
      // Keep ZWJ and ZWNJ: they are meaningful in emoji and several writing systems.
      text = text.replace(/[\u200B\u2060\uFEFF\u00AD]/g, "");
    }
    if (option("trimLineEnds")) {
      text = text.replace(/[ \t]+$/gm, "");
    }
    if (option("collapseSpaces")) {
      text = text.replace(/ {2,}/g, " ");
    }
    if (option("trimOuter")) {
      text = text.trim();
    }

    return text;
  }

  function characterCount(value) {
    return Array.from(value).length;
  }

  function stats(value) {
    const chars = characterCount(value);
    const lines = value.length ? value.split("\n").length : 0;
    const locale = language === "vi" ? "vi-VN" : "en-US";
    const words = currentMessages().stats.split(" · ");
    return chars.toLocaleString(locale) + " " + words[0] + " · " + lines.toLocaleString(locale) + " " + words[1];
  }

  function updateStats() {
    document.getElementById("sourceStats").textContent = stats(source.value);
    document.getElementById("resultStats").textContent = stats(result.value);
  }

  function setStatus(key, state) {
    const message = currentMessages()[key];
    if (message) {
      statusLine.lastElementChild.textContent = message;
    }
    statusLine.dataset.state = state || "idle";
  }

  function updateResult() {
    result.value = cleanText(source.value);
    updateStats();
    setStatus(source.value ? "statusCleaned" : "statusReady", "idle");
  }

  source.addEventListener("input", updateResult);
  ["normalizeUnicode", "removeInvisible", "normalizeSpaces", "trimLineEnds", "collapseSpaces", "trimOuter"].forEach(function (id) {
    document.getElementById(id).addEventListener("change", updateResult);
  });

  document.getElementById("clearButton").addEventListener("click", function () {
    source.value = "";
    updateResult();
    setStatus("statusCleared", "success");
    source.focus();
  });

  document.getElementById("pasteButton").addEventListener("click", async function () {
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        throw new Error("Clipboard read is unavailable");
      }
      source.value = await navigator.clipboard.readText();
      updateResult();
      setStatus("statusPasted", "success");
      source.focus();
    } catch (error) {
      setStatus("statusPasteDenied", "warning");
      source.focus();
    }
  });

  document.getElementById("copyButton").addEventListener("click", async function () {
    if (!result.value) {
      setStatus("statusEmpty", "warning");
      return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(result.value);
      } else {
        const temporary = document.createElement("textarea");
        temporary.value = result.value;
        temporary.setAttribute("readonly", "");
        temporary.style.position = "fixed";
        temporary.style.opacity = "0";
        document.body.appendChild(temporary);
        temporary.select();
        const copied = document.execCommand("copy");
        temporary.remove();
        if (!copied) throw new Error("Copy command failed");
      }
      setStatus("statusCopied", "success");
    } catch (error) {
      setStatus("statusCopyDenied", "warning");
    }
  });

  document.getElementById("downloadButton").addEventListener("click", function () {
    if (!result.value) {
      setStatus("statusEmpty", "warning");
      return;
    }
    const blob = new Blob([result.value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "clean-text.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus("statusDownloaded", "success");
  });

  languageToggle.addEventListener("click", function () {
    setLanguage(language === "vi" ? "en" : "vi");
  });

  updateResult();
  setLanguage("vi");
}());
