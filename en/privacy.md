---
layout: page
lang: en
title: Privacy Policy
---

# Privacy Policy

Last updated: November 28, 2026

Action Translation is an iPhone and iPad app that translates text using an AI provider you choose. This policy explains what happens to your data when you use it.

## In short

- The developer of Action Translation does not collect, receive, or store your data. The app has no accounts, servers, ads, analytics, or tracking.
- When you start a translation, your text goes directly from your device to the AI provider you selected.
- Your API keys and your selected provider are synced between your devices through your own iCloud account; your keys are end-to-end encrypted in iCloud Keychain. Your translation history is kept on your device and, with iCloud Sync on, in your own iCloud account. Your other settings stay on your device.

## What is sent to your AI provider

By adding an API key in Settings, you allow the app to send the data described below to that provider. The key syncs to your other devices signed in to the same Apple Account, and your permission applies there too. To withdraw your permission, remove the key: it's removed from all your devices.

Nothing is sent until you start a translation. When you do, the app sends the following directly to the provider selected in Settings (Google, Anthropic, or OpenAI):

- the text you want to translate;
- the translation instructions, including the model, the target language, the source language if you chose one, and the language of the app's interface;
- your API key, which identifies you to the provider.

Like any internet service, the provider also receives technical connection data, such as your IP address.

Your provider handles this data under its own terms and privacy policy and under your agreement with it. Terms can differ by plan: for example, some free plans allow the provider to use submitted content to improve its products. Check your provider's terms before translating confidential or personal information.

- [Google Privacy Policy](https://policies.google.com/privacy) and [Gemini API Terms](https://ai.google.dev/gemini-api/terms)
- [Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)
- [OpenAI Privacy Policy](https://openai.com/policies/privacy-policy/)

## What stays on your device

- **Translation history:** your last 50 translations, including the source text, the result, the languages, the model, the date, and the response time. Older translations are deleted automatically.
- **Settings:** your target language and the languages you use most.

The app and its extensions, for the Share menu and for the Translate command, use this data together on your device. Your API keys and your selected provider are synced through your iCloud, and the history with iCloud Sync on, as described below; the other settings are not synced anywhere. This data may also be included in device backups according to your iOS settings.

## iCloud sync

Your API keys are stored in iCloud Keychain, so a key you add, change, or remove on one device is added, changed, or removed on all your devices signed in to the same Apple Account. iCloud Keychain is end-to-end encrypted: neither Apple nor the developer can read your keys. If iCloud Keychain is off on a device, its keys stay on that device.

The provider you select in Settings is kept in your iCloud account too, so that your devices use the same one. Your other settings, such as the target language, stay on each device.

With iCloud Sync on in Settings (it's on by default), the app keeps your translation history in the private iCloud database of your Apple Account, so the history is the same on all your devices signed in to it. Apple stores this data under its own privacy policy; the developer has no access to it.

If you're not signed in to iCloud, or iCloud is off for the app, the history stays only on your device. To stop syncing, turn off iCloud Sync in Settings; the copy already in iCloud stays until you delete it.

## Content from other apps and device access

The Share extension receives only the text or link you choose to share with it. The app writes to the clipboard only when you tap Copy. It does not ask for access to your contacts, photos, location, microphone, or camera.

If Action Translation is your default translation app, the Translate command in other apps gives it only the text you selected, and the translation starts right away. The translation is saved in your history. When you tap Replace, the translation goes back to that app in place of the selected text.

## Deleting your data

- To delete a translation, swipe it in the history.
- With iCloud Sync on, a translation you delete is also deleted from iCloud and from your other devices.
- To remove an API key, clear its field in Settings: it's removed from all your devices.
- Deleting the app removes your settings and the history on that device. The history in iCloud stays: to delete it, go to Settings > [your name] > iCloud > Manage Storage > Action Translation and delete its data. Your API keys stay in iCloud Keychain after the app is deleted, so clear them in Settings first.
- To access or delete data held by your AI provider, contact that provider.

## Apple and this website

Apple handles App Store downloads under its own privacy policy. If you choose to share analytics with app developers in your iOS settings, Apple may give the developer crash and usage reports that do not identify you.

Tips in Settings are optional in-app purchases. Apple handles the payment under its own terms; the developer receives no payment details, and a tip unlocks nothing.

This website is hosted on GitHub Pages, and GitHub may log visitors' IP addresses. The website itself uses no cookies or analytics.

Each time you open the app, or use it from the Share menu or the Translate command, it downloads the list of AI models it uses from this website. The request contains no text you translate and no personal data, but as with any website visit, GitHub may log your IP address.

## Children

The developer does not knowingly collect personal data from anyone, including children.

## Changes to this policy

If this policy changes, the new version will be published on this page with a new date.

## Contact

If you have questions, [open an issue on GitHub](https://github.com/claustrofob/actiontranslation/issues). Issues are public, so do not include personal information or API keys. For privacy requests, email [action.translation.app@gmail.com](mailto:action.translation.app@gmail.com).
