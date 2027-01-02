/**
 * `aria-describedby` などに並べる id をつなぐ。無いものは飛ばし、1 つも無ければ属性ごと出さない。
 * 利用者の説明とエラー文は、どちらかで上書きせず、必ずこれで並べる。
 */
export declare const joinIds: (...ids: (string | false | undefined)[]) => string | undefined;
