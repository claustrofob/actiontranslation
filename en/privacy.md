---
layout: page
lang: en
title: Privacy Policy
---

# Privacy Policy

Last updated: December 24, 2026

Action Translation is an app for iPhone, iPad, and Mac that translates text using an AI provider you choose. This policy explains what happens to your data when you use it.

## In short

- The developer of Action Translation does not collect, receive, or store your data. The app has no accounts, servers, ads, analytics, or tracking.
- When you start a translation, your text goes directly from your device to the AI provider you selected.
- Your translation history and settings are kept on your device. Your API keys are kept in iCloud Keychain, and the provider you chose in iCloud. With iCloud Sync on, your history is also kept in your own iCloud account.

## What is sent to your AI provider

By adding an API key in Settings, you allow the app to send the data described below to that provider. The key syncs to your other devices signed in to the same Apple Account, and your permission applies there too. To withdraw your permission, remove the key: it's removed from all your devices.

Nothing is sent until you start a translation. When you do, the app sends the following directly to the provider selected in Settings (Google, Anthropic, or OpenAI):

- the text you want to translate;
- the translation instructions, including the model, the target language, and the source language if you chose one;
- your API key, which identifies you to the provider.

Like any internet service, the provider also receives technical connection data, such as your IP address.

Your provider handles this data under its own terms and privacy policy and under your agreement with it. Terms can differ by plan: for example, some free plans allow the provider to use submitted content to improve its products. Check your provider's terms before translating confidential or personal information.

- [Google Privacy Policy](https://policies.google.com/privacy) and [Gemini API Terms](https://ai.google.dev/gemini-api/terms)
- [Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)
- [OpenAI Privacy Policy](https://openai.com/policies/privacy-policy/)

## What stays on your device

- **Translation history:** every translation, until you delete it, including the source text, the result, the languages, the model, the date, and the response time.
- **Settings:** your provider, target language, the languages you use most, and text size.
- **Tip offer:** how many translations you have made, whether you hid the offer, and whether you left a tip.

The app and its extensions use this data together on your device: on iPhone and iPad, the Share menu, the Translate command, the Translate control, and the widget; on Mac, the Share menu, the Services menu, and the widget. The Recent Translations widget shows your latest translations on your Home Screen or desktop, where anyone who sees your screen can read them; remove the widget if you don't want that.

When a translation finishes while the app isn't on screen, the app shows a notification with the text and its translation, if you allow notifications. Notifications are created on your device; you can turn them off in your device's settings.

Only your history, your API keys, and the provider you chose leave your device, through your iCloud, as described below. This data may also be included in device backups according to your device settings.

## iCloud

**API keys** are stored in iCloud Keychain, which is end-to-end encrypted, so a key you add or remove on one device is added or removed on all your devices signed in to the same Apple Account. If iCloud Keychain is off, keys stay in the Keychain of your device.

**The provider you chose** is kept in iCloud key-value storage, so all your devices use the same one. The target language is each device's own.

**Translation history:** with iCloud Sync on in Settings (it's on by default), the app keeps your history in the private iCloud database of your Apple Account, so the history is the same on all your devices. If you're not signed in to iCloud, or iCloud is off for the app, the history stays only on your device. To stop syncing, turn off iCloud Sync in Settings; the copy already in iCloud stays until you delete it.

Apple stores this data under its own privacy policy; the developer has no access to any of it.

## Content from other apps and device access

The Share extension receives only the text or link you choose to share with it. On Mac, the Services menu gives the app only the text you selected. In both cases the text goes into the input field, and nothing is sent until you start the translation. The app writes to the clipboard only when you tap Copy. It does not ask for access to your contacts, photos, location, microphone, or camera.

If Action Translation is your default translation app on iPhone or iPad, the Translate command in other apps gives it only the text you selected, and the translation starts right away. The translation is saved in your history. When you tap Replace, the translation goes back to that app in place of the selected text.

## Deleting your data

- To delete a translation, swipe it in the history, or touch and hold it (on Mac, Control-click it) and choose Delete. To delete many at once, use Clear History in All History.
- With iCloud Sync on, a translation you delete is also deleted from iCloud and from your other devices.
- To remove an API key, clear its field in Settings. With iCloud Keychain on, the key is removed from all your devices.
- Deleting the app removes your settings and the history on that device. It does not remove your API keys from iCloud Keychain, so clear them first. The history in iCloud stays: to delete it, go to Settings > [your name] > iCloud > Manage Storage > Action Translation on iPhone or iPad, or System Settings > [your name] > iCloud > Manage on Mac, and delete its data.
- To access or delete data held by your AI provider, contact that provider.

## Apple and this website

Apple handles App Store downloads under its own privacy policy. If you choose to share analytics with app developers in your device settings, Apple may give the developer crash and usage reports that do not identify you.

Tips in Settings are optional in-app purchases. Apple handles the payment under its own terms; the developer receives no payment details, and a tip unlocks nothing. So that it stops offering tips once you have left one, the app checks your App Store purchase history on your device.

This website is hosted on GitHub Pages, and GitHub may log visitors' IP addresses. The website itself uses no cookies or analytics.

Each time you open the app or one of its extensions, it downloads the list of AI models it uses from this website. The request contains no text you translate and no personal data, but as with any website visit, GitHub may log your IP address.

## Children

The developer does not knowingly collect personal data from anyone, including children.

## Changes to this policy

If this policy changes, the new version will be published on this page with a new date.

## Contact

If you have questions, [open an issue on GitHub](https://github.com/claustrofob/actiontranslation/issues). Issues are public, so do not include personal information or API keys. For privacy requests, email [action.translation.app@gmail.com](mailto:action.translation.app@gmail.com).
