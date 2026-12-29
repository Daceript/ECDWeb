window.BELIEFS = [
    {
        "title": "Biblia",
        "description": "La palabra de Dios",
        "supportingPassages": [
            {
                "passage" : "2 Timothy 3:16",
                "link":"https://www.biblegateway.com/passage/?search=2+Tim+3%3A16&version=RVR1960"
            }
        ]
    },
    {
        "title": "Comision",
        "description": "La Comision",
        "supportingPassages": [
            {
                "passage" : "Matthew 28:18-20",
                "link":"https://www.biblegateway.com/passage/?search=Mat+28%3A19&version=RVR1960"
            }
        ]
    }



];
//"2 Timothy 1:1&version=RVR1960" -> 2%20Timothy%201%3A1%26version%3DRVR1960

function getLink(passage,version){
    baseLink = "https://www.biblegateway.com/passage/?search=";
    passage = encodeURIComponent(passage);
    version = encodeURIComponent(version);
    return baseLink + passage + "&version=" + version;
}