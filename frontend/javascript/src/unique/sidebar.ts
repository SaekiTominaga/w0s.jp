interface BlogNewlyJson {
	id: number;
	title: string;
}

/**
 * 日記の新着情報を取得し、サイドバーに挿入する
 *
 * @param element - HTML 要素
 * @param element.preloadSelector - JSON ファイルを指定した <link rel="preload"> 要素のセレクター
 * @param element.templateSelector - 挿入するページに存在する <tempalte> 要素のセレクター
 * @param element.titleInsertSelector - テンプレートの中で記事タイトルを挿入する要素のセレクター
 */
export const blogNewly = async (
	element: Readonly<{
		preloadSelector: string;
		templateSelector: string;
		titleInsertSelector: string;
	}>,
): Promise<void> => {
	const $preload = document.querySelector(element.preloadSelector);
	if ($preload === null) {
		return;
	} else if (!($preload instanceof HTMLLinkElement)) {
		throw new TypeError(`\`${$preload.tagName.toLowerCase()}#${$preload.id}\` is not HTMLLinkElement`);
	}

	const $template = document.querySelector(element.templateSelector);
	if ($template === null) {
		return;
	} else if (!($template instanceof HTMLTemplateElement)) {
		throw new TypeError(`\`${$template.tagName.toLowerCase()}#${$template.id}\` is not HTMLTemplateElement`);
	}

	const endPoint = $preload.href;

	/* エンドポイントから JSON ファイルを取得する */
	let response: Response;
	try {
		response = await fetch(endPoint);
	} catch (error) {
		if (error instanceof TypeError) {
			return; // ユーザー側要因であり得るエラーなので報告しない
		}

		throw error;
	}

	if (!response.ok) {
		return;
	}

	const entries = (await response.json()) as readonly Readonly<BlogNewlyJson>[];

	/* 取得したデータを HTML ページ内に挿入する */
	const $fragment = document.createDocumentFragment();

	entries.forEach((entry) => {
		const $templateClone = $template.content.cloneNode(true) as DocumentFragment;

		const $a = $templateClone.querySelector('a');
		if ($a !== null) {
			$a.href = `https://blog.w0s.jp/entry/${String(entry.id)}`;
			$templateClone.querySelector(element.titleInsertSelector)?.setHTMLUnsafe(entry.title);
		}

		$fragment.append($templateClone);
	});

	$template.parentNode?.append($fragment);

	/* 直近の祖先要素の hidden 状態を解除する */
	const $ancestorHidden = $template.closest<HTMLElement>('[hidden]');
	if ($ancestorHidden !== null) {
		$ancestorHidden.hidden = false;
	}
};
