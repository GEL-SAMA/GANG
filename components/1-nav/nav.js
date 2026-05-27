

//* ---------- export Nav ---------- *//

let paths = [
    "اسم العصابة", // Website Address
    "الرئيسية", // Home
    "قسم النخبة", // aside bar
    "قسم منشوات", // main
    "المطور",//  footer
    // "a", // Contact
];
let linkes = [
  "#home", //? paths[0]
  "#aside", //? paths[1]
  "#main", //? paths[2]
  "#footer", //? paths[3]
  // "", //?  paths[4]
  // "" //? paths[5]
]

document.body.innerHTML +=
`

    <nav class="navbar navbar-expand-lg bg-dark bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="${linkes[0]}">${paths[0]}</a>
          <button class="navbar-toggler"
           type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="${linkes[0]}">${paths[1]}</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="${linkes[1]}">${paths[2]}</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="${linkes[2]}">${paths[3]}</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="${linkes[3]}">${paths[4]}</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

`