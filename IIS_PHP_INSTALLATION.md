# 🌐 IIS + PHP 환경 설치 가이드

**대상 서버**: Developers 사이트 (developers.nicepay.co.kr)  
**환경**: Windows Server + IIS + PHP  
**작업**: 챗봇 버튼 3개 파일 추가

---

## 📋 현재 환경

```
서버: Windows Server (IIS)
웹 엔진: IIS (Internet Information Services)
언어: PHP 7.4+ (FastCGI)
사이트: developers.nicepay.co.kr
용도: 나이스페이먼츠 개발자 문서 및 API 가이드
```

---

## 📂 IIS 서버 구조

### 기존 디렉토리 구조
```
C:\inetpub\wwwroot\developers.nicepay.co.kr\
├── index.php                    # 메인 페이지
├── api\
│   ├── v1\
│   │   └── *.php                # API 문서 페이지들
│   └── v2\
│       └── *.php
├── guide\
│   └── *.php                    # 개발 가이드 페이지들
├── assets\
│   ├── css\
│   ├── js\
│   └── images\
└── includes\
    └── *.php                    # 공통 PHP 인클루드 파일들
```

### 추가할 디렉토리 구조
```
C:\inetpub\wwwroot\developers.nicepay.co.kr\
└── assets\
    └── chatbot\                 ← 📁 새로 생성
        ├── chatbot-button.js    ← ✅ 추가
        ├── chatbot-button.css   ← ✅ 추가
        └── chatbot-config.js    ← ✅ 추가
```

---

## 🚀 설치 단계

### Step 1: IIS 서버 접속

```powershell
# 원격 데스크톱 또는 직접 접속
# 또는 파일 공유를 통한 복사
```

---

### Step 2: chatbot 폴더 생성

```powershell
# PowerShell (관리자 권한)
cd C:\inetpub\wwwroot\developers.nicepay.co.kr\assets

# chatbot 폴더 생성
New-Item -ItemType Directory -Name chatbot -Force
```

**또는 탐색기에서**:
```
C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\
우클릭 → 새로 만들기 → 폴더 → "chatbot"
```

---

### Step 3: 파일 복사

```powershell
# GitHub에서 다운로드한 파일을 복사
Copy-Item "D:\dev\cursor-workspace\for-developers-site\chatbot-button.js" `
          "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot\"

Copy-Item "D:\dev\cursor-workspace\for-developers-site\chatbot-button.css" `
          "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot\"

Copy-Item "D:\dev\cursor-workspace\for-developers-site\chatbot-config.js" `
          "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot\"
```

**또는 수동 복사**:
1. `for-developers-site` 폴더 열기
2. 3개 파일 선택 (chatbot-button.js, chatbot-button.css, chatbot-config.js)
3. 복사 (Ctrl+C)
4. `C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot\` 열기
5. 붙여넣기 (Ctrl+V)

---

### Step 4: IIS 권한 설정

```powershell
# IIS 사용자에게 읽기 권한 부여
icacls "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot" `
       /grant "IIS_IUSRS:(OI)(CI)R"
```

---

### Step 5: MIME 타입 확인 (web.config)

**파일**: `C:\inetpub\wwwroot\developers.nicepay.co.kr\web.config`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <system.webServer>
        <staticContent>
            <!-- JavaScript -->
            <remove fileExtension=".js" />
            <mimeMap fileExtension=".js" mimeType="application/javascript" />
            
            <!-- CSS -->
            <remove fileExtension=".css" />
            <mimeMap fileExtension=".css" mimeType="text/css" />
        </staticContent>
    </system.webServer>
</configuration>
```

---

## 📄 PHP 페이지에 추가

### 모든 PHP 페이지에 추가

**방법 1: 공통 헤더 파일 수정** (권장)

**파일**: `includes/header.php`

```php
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>나이스페이먼츠 개발자 사이트</title>
    
    <!-- 기존 CSS/JS -->
    <link rel="stylesheet" href="/assets/css/main.css">
    
    <!-- 챗봇 버튼 추가 -->
    <script src="/assets/chatbot/chatbot-config.js"></script>
    <script src="/assets/chatbot/chatbot-button.js"></script>
    <link rel="stylesheet" href="/assets/chatbot/chatbot-button.css">
</head>
<body>
```

**방법 2: 개별 PHP 페이지에 추가**

```php
<?php include('includes/header.php'); ?>

<!-- 페이지 내용 -->
<div class="container">
    <h1>API 문서</h1>
    <!-- ... -->
</div>

<!-- 챗봇 버튼 스크립트 (푸터 전) -->
<script src="/assets/chatbot/chatbot-config.js"></script>
<script src="/assets/chatbot/chatbot-button.js"></script>
<link rel="stylesheet" href="/assets/chatbot/chatbot-button.css">

<?php include('includes/footer.php'); ?>
```

**방법 3: 푸터 파일에 추가**

**파일**: `includes/footer.php`

```php
    <!-- 기존 스크립트들 -->
    <script src="/assets/js/common.js"></script>
    
    <!-- 챗봇 버튼 -->
    <script src="/assets/chatbot/chatbot-config.js"></script>
    <script src="/assets/chatbot/chatbot-button.js"></script>
    <link rel="stylesheet" href="/assets/chatbot/chatbot-button.css">
</body>
</html>
```

---

## ✅ 설치 확인

### 1. 파일 확인
```
브라우저에서 직접 접속:
✅ https://developers.nicepay.co.kr/assets/chatbot/chatbot-button.js
✅ https://developers.nicepay.co.kr/assets/chatbot/chatbot-button.css
✅ https://developers.nicepay.co.kr/assets/chatbot/chatbot-config.js

→ 파일이 다운로드되거나 내용이 표시되면 성공
```

### 2. 버튼 표시 확인
```
1. Developers 사이트 아무 페이지 접속
2. 우측 하단에 챗봇 버튼 표시 확인
3. 버튼 클릭
4. 팝업 창 열림 확인
```

### 3. 개발자 도구 확인
```
F12 → Console 탭
✅ 에러 없음
✅ "Chatbot initialized" 메시지 확인
```

---

## 🔧 IIS 설정 참고

### PHP 실행 환경 확인

```powershell
# IIS Manager 열기
# → 사이트 선택
# → Handler Mappings 확인
# → *.php가 PHP-FastCGI로 매핑되어 있는지 확인
```

### URL Rewrite 설정 (필요시)

```xml
<!-- web.config -->
<configuration>
    <system.webServer>
        <rewrite>
            <rules>
                <!-- PHP 라우팅 규칙 -->
                <rule name="PHP Routes" stopProcessing="true">
                    <match url="^(.*)$" />
                    <conditions>
                        <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
                        <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
                    </conditions>
                    <action type="Rewrite" url="index.php?url={R:1}" />
                </rule>
            </rules>
        </rewrite>
    </system.webServer>
</configuration>
```

---

## 🎨 챗봇 버튼 커스터마이징

### 설정 파일 수정

**파일**: `chatbot-config.js`

```javascript
window.ChatbotConfig = {
    // 팝업 설정
    popupUrl: 'https://chatbot.nicepay.co.kr',
    popupWidth: 400,
    popupHeight: 600,
    
    // 버튼 위치
    buttonPosition: {
        bottom: '20px',
        right: '20px'
    },
    
    // 버튼 스타일
    buttonColor: '#667eea',      // 원하는 색상으로 변경
    buttonText: '💬 문의하기',   // 버튼 텍스트 변경
    
    // 환경별 설정
    environment: 'production'     // development | production
};
```

---

## 📱 모바일 대응

### 반응형 설정 확인

**파일**: `chatbot-button.css`

```css
/* 모바일 대응 (이미 구현됨) */
@media (max-width: 768px) {
    .chatbot-button {
        bottom: 15px;
        right: 15px;
        width: 50px;
        height: 50px;
    }
}
```

---

## 🐛 문제 해결

### ❌ 버튼이 표시되지 않음

**확인사항**:
1. JavaScript 파일 로드 확인 (F12 → Network 탭)
2. CSS 파일 로드 확인
3. Console 에러 확인
4. IIS 폴더 권한 확인

**해결**:
```powershell
# IIS 권한 재설정
icacls "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot" /reset
icacls "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot" /grant "Everyone:(OI)(CI)R"
```

---

### ❌ 팝업 차단됨

**원인**: 브라우저 팝업 차단

**해결**:
```
1. 브라우저 주소창 우측 팝업 차단 아이콘 클릭
2. "developers.nicepay.co.kr의 팝업 허용"
3. 페이지 새로고침
```

---

### ❌ CORS 에러

**원인**: 챗봇 API 서버의 CORS 설정

**해결**: 챗봇서버 `main.py`에서 CORS 설정 확인
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://developers.nicepay.co.kr",  # IIS PHP 사이트
        "https://chatbot.nicepay.co.kr",     # 채팅창 웹앱
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 📝 PHP 페이지 통합 예시

### API 문서 페이지 (api/v1/payment.php)

```php
<?php
// 공통 헤더 인클루드
include($_SERVER['DOCUMENT_ROOT'] . '/includes/header.php');
?>

<div class="container">
    <h1>결제 API 문서</h1>
    
    <section class="api-section">
        <h2>1. 결제 요청</h2>
        <pre><code>
POST /api/v1/payments
Content-Type: application/json
        </code></pre>
    </section>
    
    <!-- API 문서 내용 -->
</div>

<?php
// 공통 푸터 인클루드 (챗봇 버튼 포함)
include($_SERVER['DOCUMENT_ROOT'] . '/includes/footer.php');
?>
```

### 공통 헤더 (includes/header.php)

```php
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>나이스페이먼츠 개발자 사이트</title>
    
    <!-- 기존 CSS -->
    <link rel="stylesheet" href="/assets/css/bootstrap.min.css">
    <link rel="stylesheet" href="/assets/css/main.css">
    
    <!-- 챗봇 버튼 CSS -->
    <link rel="stylesheet" href="/assets/chatbot/chatbot-button.css">
</head>
<body>
    <!-- 네비게이션 바 -->
    <nav class="navbar">
        <!-- ... -->
    </nav>
```

### 공통 푸터 (includes/footer.php)

```php
    <!-- 푸터 -->
    <footer>
        <p>&copy; 2025 나이스정보통신</p>
    </footer>
    
    <!-- 기존 스크립트 -->
    <script src="/assets/js/jquery.min.js"></script>
    <script src="/assets/js/bootstrap.min.js"></script>
    
    <!-- 챗봇 버튼 스크립트 -->
    <script src="/assets/chatbot/chatbot-config.js"></script>
    <script src="/assets/chatbot/chatbot-button.js"></script>
</body>
</html>
```

---

## 🔒 IIS 보안 설정

### 1. 디렉토리 권한

```powershell
# 읽기 전용 권한 부여
icacls "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot" `
       /grant "IIS_IUSRS:(OI)(CI)R"

# 확인
icacls "C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot"
```

### 2. MIME 타입 설정

**IIS Manager**:
```
1. 사이트 선택
2. MIME Types 더블클릭
3. 확인:
   - .js → application/javascript
   - .css → text/css
```

**또는 web.config**:
```xml
<configuration>
    <system.webServer>
        <staticContent>
            <mimeMap fileExtension=".js" mimeType="application/javascript" />
            <mimeMap fileExtension=".css" mimeType="text/css" />
        </staticContent>
    </system.webServer>
</configuration>
```

---

## 🧪 테스트

### 1. 로컬 테스트 (IIS 서버에서)

```
1. 브라우저 열기
2. http://localhost 또는 https://developers.nicepay.co.kr 접속
3. 우측 하단 챗봇 버튼 확인
4. 버튼 클릭 → 팝업 열림 확인
```

### 2. 원격 테스트

```
1. 외부 PC에서 접속
2. https://developers.nicepay.co.kr 접속
3. 버튼 표시 확인
4. 팝업 기능 확인
```

### 3. 크로스 브라우저 테스트

```
✅ Chrome 최신
✅ Edge 최신
✅ Firefox 최신
⚠️ IE11 - 제한적 지원
```

---

## 📊 IIS 로그 확인

### 액세스 로그

```
위치: C:\inetpub\logs\LogFiles\W3SVC1\

확인:
- chatbot-button.js 요청 (200 OK)
- chatbot-button.css 요청 (200 OK)
- chatbot-config.js 요청 (200 OK)
```

### 에러 로그

```
위치: Windows Event Viewer
→ Windows Logs
→ Application
→ 필터: IIS
```

---

## 🔄 업데이트 프로세스

### 챗봇 버튼 업데이트 시

```powershell
# 1. GitHub에서 최신 버전 가져오기
cd D:\dev\cursor-workspace\for-developers-site
git pull origin main

# 2. IIS 서버로 복사
Copy-Item *.js,*.css C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot\ -Force

# 3. 브라우저 캐시 클리어 (Ctrl + Shift + Delete)
```

---

## 📱 모바일 PHP 페이지 대응

```php
<?php
// 모바일 감지
$isMobile = preg_match("/(android|avantgo|blackberry|bolt|boost|cricket|docomo|fone|hiptop|mini|mobi|palm|phone|pie|tablet|up\.browser|up\.link|webos|wos)/i", $_SERVER["HTTP_USER_AGENT"]);

if ($isMobile) {
    // 모바일용 헤더
    include('includes/header-mobile.php');
} else {
    // PC용 헤더
    include('includes/header.php');
}
?>

<!-- 챗봇 버튼은 두 환경 모두 표시 -->
<script src="/assets/chatbot/chatbot-config.js"></script>
<script src="/assets/chatbot/chatbot-button.js"></script>
```

---

## 🌐 CDN 사용 (선택사항)

### 성능 개선을 위한 CDN 설정

```html
<!-- Option 1: IIS 직접 로드 -->
<script src="/assets/chatbot/chatbot-button.js"></script>

<!-- Option 2: CDN 사용 (설정 시) -->
<script src="https://cdn.nicepay.co.kr/chatbot/chatbot-button.js"></script>
```

---

## 📋 체크리스트

### 설치 전
- [ ] IIS 서버 접속 권한 확인
- [ ] PHP 정상 작동 확인
- [ ] assets 폴더 쓰기 권한 확인

### 설치 중
- [ ] chatbot 폴더 생성
- [ ] 3개 파일 복사 완료
- [ ] IIS 권한 설정
- [ ] MIME 타입 확인

### 설치 후
- [ ] 파일 URL 직접 접속 테스트
- [ ] PHP 페이지에서 버튼 표시 확인
- [ ] 팝업 기능 확인
- [ ] 모바일 환경 테스트

---

## 🎉 완료!

**IIS + PHP 환경에서 챗봇 버튼 설치 완료!**

### 설치 위치
```
C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot\
├── ✅ chatbot-button.js
├── ✅ chatbot-button.css
└── ✅ chatbot-config.js
```

### PHP 페이지 통합
```php
✅ includes/header.php (또는 footer.php)에 스크립트 추가
✅ 모든 PHP 페이지에서 자동으로 버튼 표시
```

---

**문의**: developers.nicepay.co.kr의 모든 PHP 페이지에서 챗봇 버튼이 표시됩니다! 🎊

