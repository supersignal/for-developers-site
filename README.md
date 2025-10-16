# Developers 사이트용 챗봇 버튼

## 파일 목록

- `chatbot-button.js` - 팝업 호출 스크립트
- `chatbot-button.css` - 버튼 스타일
- `chatbot-config.js` - 설정 파일

## IIS 서버 설치

이 파일들을 IIS 서버의 다음 경로로 업로드:

```
C:\inetpub\wwwroot\developers.nicepay.co.kr\assets\chatbot\
```

## PHP 페이지에 추가

```html
<script src="/assets/chatbot/chatbot-config.js"></script>
<script src="/assets/chatbot/chatbot-button.js"></script>
<link rel="stylesheet" href="/assets/chatbot/chatbot-button.css">
```


