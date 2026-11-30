if (typeof fontSizeTimes === "undefined") {
    const savedFontSizeTimes = localStorage.getItem("font-size-times")
    var fontSizeTimes = savedFontSizeTimes === null
        ? 1
        : Number(savedFontSizeTimes)
}
const textElements = document.querySelectorAll("a, p, h1, h2, h3, h4, h5, h6, li")
for (const text of textElements) {
    getOriginalFontSize(text)
}
let allOk = true
for (const text of textElements){
    const fontSize = getOriginalFontSize(text)
    const ok = setFontSizePX(text, fontSize * fontSizeTimes)
    if (!ok && allOk){
        allOk = false
    }
}
if (!allOk){
    alert(
        `
        ⚠️文字字号调整失败，请稍后再试。
        这只会让文字字号与您预期不一致，不会影响其他功能。
        `
    )
}

/**
 * @param {HTMLElement} textElement 
 * @returns {number}
*/
function getOriginalFontSize(textElement){
    if (textElement.dataset.originalFontSize !== undefined) {
        return Number(textElement.dataset.originalFontSize)
    }
    textElement.dataset.originalFontSize = parseFloat(getComputedStyle(textElement).fontSize).toString()
    return parseFloat(getComputedStyle(textElement).fontSize)
}
/**
 * @param {HTMLElement} textElement 
 * @param {number} value
 * @returns {boolean}
*/
function setFontSizePX(textElement, px){
    if (!(textElement instanceof HTMLElement)) {
        return false
    }
    try {
        textElement.style.fontSize = `${px.toString()}px`
        return true
    }
    catch {
        return false
    }
}