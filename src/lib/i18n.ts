export type Lang = "pt" | "jp";

export const dict = {
    pt: {
        title: "FESTANAAA",
        subtitle: "Eventos brasileiros no Japão.",
        search: "Pesquisar",
        city: "Cidade",
        category: "Categoria",
        total: "Total",
        organizerArea: "Área do Organizador",
        admin: "Admin",
        noEvents: "Nenhum evento publicado ainda",
        all: "Todas",
        sponsored: "Espaço patrocinado",
        advertiseTitle: "Divulgue seu negócio aqui",
        advertiseDesc: "Alcance brasileiros no Japão com seu evento, bar ou restaurante.",
        advertiseBtn: "Anunciar aqui",

        ads: {
            sponsored: "Espaço patrocinado",
            headline: "Divulgue seu negócio aqui",
            text: "Alcance brasileiros no Japão com seu evento, bar ou restaurante.",
            cta: "Anunciar aqui",
            adsense: "Google AdSense",
            placeholder: "(placeholder) anúncio automático",
        },
        },
        jp: {
            title: "フェスタナー",
            subtitle: "日本で開催されるブラジル系イベント。",
            search: "検索",
            city: "都市",
            category: "カテゴリー",
            total: "合計",
            organizerArea: "主催者エリア",
            admin: "管理",
            noEvents: "公開されたイベントはまだありません",
            all: "すべて",
            sponsored: "スポンサー広告",
            advertiseTitle: "ここにあなたのビジネスを掲載しませんか",
            advertiseDesc: "日本在住のブラジル人にあなたのイベント・バー・レストランをPRしましょう",
            advertiseBtn: "広告を掲載する",

            ads: {
                sponsored: "スポンサー枠",
                headline: "ここに広告を掲載",
                text: "日本在住ブラジル人に、イベント・バー・レストランをPRできます。",
                cta: "広告を出す",
                adsense: "Google AdSense",
                placeholder: "（プレースホルダー）自動広告",
            },
        }
        } as const;
