---
title: Markdown 排版範例
date: 2026-11-08
description: 標題、引言、清單、表格與程式碼區塊的呈現效果。
tags: [Astro, Markdown]
categories: [技術]
---

## 引言

> 文章寫得越短，留白就越多。
>
> 引言也可以有第二段。

## 清單

- 第一項
- 第二項，包含 **粗體**、*斜體* 與 `inline code`

1. 先寫
2. 再改

## 表格

| 欄位 | 說明 |
| --- | --- |
| `title` | 文章標題 |
| `date` | 發佈日期 |

## 程式碼

```js
// 問候北極熊
function greet(name) {
  const message = `Hello, ${name}!`;

  console.log(message);
  return message.length > 10 ? message : null;
}
```

```bash
npm install
npm run dev
```

```
沒有指定語言的區塊
```
