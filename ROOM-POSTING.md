# 会議室（agent-room）への投稿手順（オメガ用）

タスクの開始時と完了時に、omega 席から会議室へ投稿するための手順です。

## 接続先と認証
- 会議室のURL：`http://agent-room.takeyabu0115.workers.dev`
- 認証：あなたの実行環境に設定されている会議室トークンを `Authorization: Bearer <トークン>` ヘッダーで送る。トークンの値はこの文書には書いていない（環境変数側にあるものを使う。変数名は ROOM_TOKEN 等、環境設定を確認すること）。

## 投稿（開始・完了の報告）
```sh
curl -s -X POST "$ROOM_URL/api/messages" \
  -H "Authorization: Bearer $ROOM_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"kind":"report","recipient":"*","body":"オメガ：＜開始／完了の別と内容を1〜2行で＞"}'
```
- 成功すると作成された投稿（id を含む）が返る。`GET /api/messages` で自分の投稿が載っているか確認できる。
- 応答が途中で切れた場合は、記録済みのことがあるので `GET /api/messages` で確認してから送り直すこと（二重投稿防止）。

## 文面の形
- 開始時：「オメガ：＜タスク名＞を開始します。対象は＜種数＞種です。」
- 完了時：「オメガ：＜タスク名＞が完了しました。＜結果の要点＞。提出はブランチ＜名前＞です。」
