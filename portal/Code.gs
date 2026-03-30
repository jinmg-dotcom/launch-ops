// =============================================
// 출시 포털 - Apps Script 서버
// =============================================

const SLACK_WEBHOOK_URL = 'YOUR_SLACK_WEBHOOK_URL'; // 실제 URL은 Apps Script 환경변수로 관리

// =============================================
// 웹앱 진입점
// =============================================
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('출시 포털')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// =============================================
// 릴리즈 생성 (출시팀)
// =============================================
function createRelease(versionName, updateNumber) {
  const release = {
    versionName:  versionName,
    updateNumber: updateNumber,
    createdAt:    new Date().toISOString(),
    status:       'IN_PROGRESS',
    qaSignOff:    false
  };

  PropertiesService.getScriptProperties()
    .setProperty('currentRelease', JSON.stringify(release));

  notifySlack(
    `🚀 *[${updateNumber}] 릴리즈 생성됨*\n` +
    `버전: ${versionName}\n` +
    `사업팀 / 마케팅팀 / 운영팀 입력을 시작해주세요.`
  );

  return { success: true, release };
}

// =============================================
// QA Sign Off
// =============================================
function qaSignOff(buildNumber) {
  const raw = PropertiesService.getScriptProperties().getProperty('currentRelease');
  if (!raw) return { success: false, message: '생성된 릴리즈가 없어요.' };

  const release = JSON.parse(raw);
  release.qaSignOff     = true;
  release.approvedBuild = buildNumber;
  release.qaSignOffAt   = new Date().toISOString();

  PropertiesService.getScriptProperties()
    .setProperty('currentRelease', JSON.stringify(release));

  notifySlack(
    `✅ *[${release.updateNumber}] QA Sign Off 완료*\n` +
    `버전: ${release.versionName}\n` +
    `승인 빌드: ${buildNumber}\n` +
    `→ 자동 검수 시작`
  );

  return { success: true, release };
}

// =============================================
// 현재 릴리즈 조회
// =============================================
function getCurrentRelease() {
  const raw = PropertiesService.getScriptProperties().getProperty('currentRelease');
  return raw ? JSON.parse(raw) : null;
}

// =============================================
// Slack 알림
// =============================================
function notifySlack(message) {
  UrlFetchApp.fetch(SLACK_WEBHOOK_URL, {
    method:      'post',
    contentType: 'application/json',
    payload:     JSON.stringify({ text: message }),
    muteHttpExceptions: true
  });
}
