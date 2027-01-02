import buttonCheckboxes from '@w0s/button-checkboxes';
import buttonClipboard from '@w0s/button-clipboard';
import buttonConfirm from '@w0s/button-confirm';
import buttonMediaSamePlay from '@w0s/button-media-same-play';
import detailsAnimation from '@w0s/details-animation';
import footnoteReferencePopover from '@w0s/footnote-reference-popover';
import formControlValidation from '@w0s/form-control-validation';
import formSubmitOverlay from '@w0s/form-submit-overlay';
import inputDateToText from '@w0s/input-date-to-text';
import inputSwitch from '@w0s/input-switch';
import { convert } from '@w0s/string-convert';
import adsense from './component/adsense.ts';
import searchEngine from './component/searchEngine.ts';
import tableTheadStickey from './component/tableTheadStickey.ts';
import { blogNewly } from './unique/sidebar.ts';
import domEvent from './util/domEvent.ts';
import reportJsError from './util/reportJsError.ts';
import trustedTypes from './util/trustedTypes.ts';

/**
 * w0s.jp（エラーページを除く）
 */

if ('reportError' in globalThis) {
	/* JS エラーレポート */
	reportJsError();

	/* Trusted Types */
	trustedTypes();

	try {
		/* チェックボックス群の全選択/全解除ボタン */
		buttonCheckboxes(document.querySelectorAll('.js-button-checkboxes'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* クリップボード書き込みボタン */
		buttonClipboard(document.querySelectorAll('.js-button-clipboard'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* ボタン押下時に確認メッセージを表示 */
		buttonConfirm(document.querySelectorAll('.js-button-confirm'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* 複数音声/動画の同時再生ボタン */
		buttonMediaSamePlay(document.querySelectorAll('.js-button-media-same-play'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* アニメーション <details> */
		detailsAnimation(document.querySelectorAll('.js-details-animation'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* 脚注ポップオーバー */
		footnoteReferencePopover('footnote-reference');
	} catch (error) {
		reportError(error);
	}

	try {
		/* 入力バリデーション（エラー時はメッセージを画面表示する） */
		formControlValidation(document.querySelectorAll('.js-validation'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* 送信ボタン2度押し防止 */
		formSubmitOverlay(document.querySelectorAll('.js-submit-overlay'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* 日付入力欄を <input type="text"> で表示 */
		inputDateToText(document.querySelectorAll('.js-input-date-to-text'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* Switch control */
		inputSwitch('input-switch');
	} catch (error) {
		reportError(error);
	}

	if (CSS.supports('selector(x:has(x))')) {
		try {
			/* <thead> の sticky スクロール量調整 */
			tableTheadStickey(document.querySelectorAll('.js-thead-sticky-table:has([id])'));
		} catch (error) {
			reportError(error);
		}
	}

	try {
		/* 指定位置スクロール */
		document.querySelector<HTMLElement>('.js-scroll-into-view')?.scrollIntoView({
			behavior: 'instant',
		});
	} catch (error) {
		reportError(error);
	}

	try {
		/* 入力値の変換 */
		document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.js-convert-trim').forEach(($formCtrl) => {
			$formCtrl.addEventListener(
				'change',
				() => {
					$formCtrl.value = convert($formCtrl.value, {
						trim: true,
					});
				},
				{ passive: true },
			);
		});
	} catch (error) {
		reportError(error);
	}

	try {
		/* 検索エンジン選択 */
		searchEngine(document.querySelector('.js-search-engine'));
	} catch (error) {
		reportError(error);
	}

	try {
		/* 日記新着記事 */
		await blogNewly({
			preloadSelector: '#blog-newly-json',
			templateSelector: '#sidebar-blog-newly-template',
			titleInsertSelector: '[class^="text astro-"]',
		});
	} catch (error) {
		reportError(error);
	}

	try {
		/* Google AdSense */
		adsense(document.querySelectorAll('.js-ads-google'), { rootMargin: '100px' });
	} catch (error) {
		reportError(error);
	}

	/* DOM event */
	globalThis.addEventListener('beforeprint', domEvent, { passive: true });
	globalThis.addEventListener('afterprint', domEvent, { passive: true });
}
