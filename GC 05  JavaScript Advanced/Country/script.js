function showCountryDetails() {

    const input = document.getElementById("countryInput").value.trim().toLowerCase();

    const countries = {
        "afghanistan": { capital: "Kabul", code: "AF" },
        "armenia": { capital: "Yerevan", code: "AM" },
        "azerbaijan": { capital: "Baku", code: "AZ" },
        "bahrain": { capital: "Manama", code: "BH" },
        "bangladesh": { capital: "Dhaka", code: "BD" },
        "bhutan": { capital: "Thimphu", code: "BT" },
        "brunei": { capital: "Bandar Seri Begawan", code: "BN" },
        "cambodia": { capital: "Phnom Penh", code: "KH" },
        "china": { capital: "Beijing", code: "CN" },
        "georgia": { capital: "Tbilisi", code: "GE" },
        "india": { capital: "New Delhi", code: "IN" },
        "indonesia": { capital: "Jakarta", code: "ID" },
        "iran": { capital: "Tehran", code: "IR" },
        "iraq": { capital: "Baghdad", code: "IQ" },
        "israel": { capital: "Jerusalem", code: "IL" },
        "japan": { capital: "Tokyo", code: "JP" },
        "jordan": { capital: "Amman", code: "JO" },
        "kazakhstan": { capital: "Nur-Sultan", code: "KZ" },
        "kuwait": { capital: "Kuwait City", code: "KW" },
        "kyrgyzstan": { capital: "Bishkek", code: "KG" },
        "laos": { capital: "Vientiane", code: "LA" },
        "lebanon": { capital: "Beirut", code: "LB" },
        "malaysia": { capital: "Kuala Lumpur", code: "MY" },
        "maldives": { capital: "Malé", code: "MV" },
        "mongolia": { capital: "Ulaanbaatar", code: "MN" },
        "myanmar": { capital: "Naypyidaw", code: "MM" },
        "nepal": { capital: "Kathmandu", code: "NP" },
        "north korea": { capital: "Pyongyang", code: "KP" },
        "oman": { capital: "Muscat", code: "OM" },
        "pakistan": { capital: "Islamabad", code: "PK" },
        "palestine": { capital: "Ramallah", code: "PS" },
        "philippines": { capital: "Manila", code: "PH" },
        "qatar": { capital: "Doha", code: "QA" },
        "russia": { capital: "Moscow", code: "RU" },
        "saudi arabia": { capital: "Riyadh", code: "SA" },
        "singapore": { capital: "Singapore", code: "SG" },
        "south korea": { capital: "Seoul", code: "KR" },
        "sri lanka": { capital: "Sri Jayawardenepura Kotte", code: "LK" },
        "syria": { capital: "Damascus", code: "SY" },
        "taiwan": { capital: "Taipei", code: "TW" },
        "tajikistan": { capital: "Dushanbe", code: "TJ" },
        "thailand": { capital: "Bangkok", code: "TH" },
        "turkey": { capital: "Ankara", code: "TR" },
        "turkmenistan": { capital: "Ashgabat", code: "TM" },
        "united arab emirates": { capital: "Abu Dhabi", code: "AE" },
        "uzbekistan": { capital: "Tashkent", code: "UZ" },
        "vietnam": { capital: "Hanoi", code: "VN" },
        "yemen": { capital: "Sana'a", code: "YE" }
    };

    if (!(input in countries)) {
        alert("Entered country is not in Asia or not in the list!");
        document.getElementById("capital").innerText = "";
        document.getElementById("flag").src = "";
        return;
    }

    document.getElementById("capital").innerText =
        "Capital: " + countries[input].capital;

    document.getElementById("flag").src =
        "https://flagcdn.com/w320/" +
        countries[input].code.toLowerCase() +
        ".png";
}
