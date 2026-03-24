// Block unwanted results in Baidu search

const CSDN_PATTERNS = [
  'blog.csdn.net',
  'csdn.net',
  'csdn'
];

// Text patterns to block (case insensitive)
const BLOCK_TEXT_PATTERNS = [
  '文心智能体',
  '文心快码',
  '广告'
];

function isCsdnContent(text) {
  if (!text) return false;
  const lowerText = text.toLowerCase();
  return CSDN_PATTERNS.some(pattern => lowerText.includes(pattern));
}

function isCsdnUrl(url) {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();
  return CSDN_PATTERNS.some(pattern => lowerUrl.includes(pattern));
}

function containsBlockedText(text) {
  if (!text) return false;
  return BLOCK_TEXT_PATTERNS.some(pattern => text.includes(pattern));
}

function shouldBlockResult(result) {
  // Check container attributes
  const containerMu = result.getAttribute('mu') || '';
  const containerFk = result.getAttribute('fk') || '';
  const containerSrcid = result.getAttribute('srcid') || '';
  const containerTpl = result.getAttribute('tpl') || '';

  if (isCsdnUrl(containerMu) || containsBlockedText(containerMu)) return true;
  if (isCsdnUrl(containerFk) || containsBlockedText(containerFk)) return true;
  if (isCsdnContent(containerSrcid) || containsBlockedText(containerSrcid)) return true;
  if (containsBlockedText(containerTpl)) return true;

  // Check links
  const links = result.querySelectorAll('a');
  for (const link of links) {
    const href = link.getAttribute('href') || '';
    const linkText = link.innerText || '';
    const dataUrl = link.getAttribute('data-url') || '';
    const mu = link.getAttribute('mu') || '';

    if (isCsdnUrl(href) || containsBlockedText(href)) return true;
    if (isCsdnContent(linkText) || containsBlockedText(linkText)) return true;
    if (isCsdnUrl(dataUrl) || containsBlockedText(dataUrl)) return true;
    if (isCsdnUrl(mu) || containsBlockedText(mu)) return true;
  }

  // Check displayed URL elements
  const urlElements = result.querySelectorAll('.c-showurl, .c-color-green, [data-tuiguang]');
  for (const el of urlElements) {
    if (isCsdnContent(el.innerText) || containsBlockedText(el.innerText)) return true;
  }

  // Check container text for patterns
  const containerText = result.innerText || '';
  if (containsBlockedText(containerText)) return true;
  if (containerText.toLowerCase().includes('csdn博客')) return true;
  if (containerText.toLowerCase().includes('csdn技术社区')) return true;
  if (/csdn.*博客/i.test(containerText)) return true;

  return false;
}

function removeCsdnResults() {
  const selectors = [
    '.c-container',
    '.result',
    '#content_left > div'
  ];

  let removedCount = 0;

  selectors.forEach(selector => {
    const results = document.querySelectorAll(selector);
    results.forEach(result => {
      if (result.style.display === 'none') return;

      if (shouldBlockResult(result)) {
        result.style.display = 'none';
        removedCount++;
      }
    });
  });

  if (removedCount > 0) {
    console.log(`[Block Baidu] Removed ${removedCount} unwanted results`);
  }

  return removedCount;
}

// Initial run
removeCsdnResults();

// Observe DOM changes for dynamic loading
const observer = new MutationObserver((mutations) => {
  let shouldCheck = false;
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      shouldCheck = true;
      break;
    }
  }
  if (shouldCheck) {
    removeCsdnResults();
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

console.log('[Block Baidu] Extension loaded - blocking: CSDN, 文心智能体, 文心快码, 广告');
