function openModelLink() {
    const modelUrlMap = {
        'distilbert': 'https://ekoninfochecker.efri.uniri.hr/2024/11/17/distilbert/',
        'bert': 'https://ekoninfochecker.efri.uniri.hr/2024/11/17/bert/',
        'bertic': 'https:/ekoninfochecker.efri.uniri.hr/2024/11/17/bertic-model-na-hrvatskom-jeziku/'
    };
    const selectedModel = document.getElementById('modelDropdown').value;
    const url = modelUrlMap[selectedModel];
    window.location.href = url;
}

function refresh() {
    window.location.reload();
    document.getElementById("Search").removeAttribute("hidden");
    document.getElementById("Refresh").setAttribute("hidden", "hidden");
    document.getElementById("Response").setAttribute("hidden", "hidden");
}

function fetchData() {
    document.getElementById("show").innerHTML = "Vaši podaci se obrađuju. Za dobivanje odgovora obično je potrebno 2-3 minute. Zato molimo da budete strpljivi. <br> <center><img src='https://ekoninfochecker.efri.uniri.hr/wp-content/uploads/2024/11/Preloader_3.gif' style='width: 64px; height: 64px;'></center>";
  jQuery(document).ready(function($) {

        $.ajax({
            datatype: 'json',
            type: 'GET',
            url: 'https://ekoninfochecker1.efri.uniri.hr/detect?text=' + encodeURIComponent(document.getElementById("Quest").value) + '&model=' + document.getElementById('modelDropdown').value,
            success: function(response) {
                console.log("Received response:", response);

                if (typeof response === 'string') {
                    try {
                        response = JSON.parse(response);
                    } catch (error) {
                        console.error("Parsing error:", error);
                        document.getElementById("show").innerHTML = "Error parsing JSON data.";
                        return;
                    }
                }

                const tableBody = document.getElementById('data-table').getElementsByTagName('tbody')[0];
                tableBody.innerHTML = "";

                Object.entries(response).forEach(([key, value]) => {
                    const row = tableBody.insertRow();
                    const cellKey = row.insertCell(0);
                    const cellValue = row.insertCell(1);
                    cellKey.textContent = key;
                    cellValue.textContent = value;
                });
                document.getElementById("show").innerHTML = "";
                document.getElementById("Search").setAttribute("hidden", "hidden");
                document.getElementById("Refresh").removeAttribute("hidden");
            },
            timeout: 500000,
            error: function(request, status, error) {
                document.getElementById("show").innerHTML = "Pogreška: " + status + "\n " + error + '\n  Pokušajte ponovo za nekoliko minuta';
            }
        });
    });
}
