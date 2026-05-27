
let Names = {
  id_01: {
    text: `
    النص خاصتك هنا
    `,
    Img: "./assets/images/imgUsers/id1.jpg",
    contLink: "#",
  },
  id_02: {
    text: 
    `
    نص
    `,
    Img: "./assets/images/imgUsers/id1.jpg",
    contLink: "##",
  },
  id_03: {
    text: 
    `
    النص هنا
    `,
    Img: "./assets/images/imgUsers/id1.jpg",
    contLink: "###",
  },
};

//* -------- ----- Create Project ----- -------- *//

let Main = document.createElement("main"); //! Main => Root
let Row = document.createElement("div");

function element(yotext, yoimg, yoContLink) {
  let Col = document.createElement("div");
  let Card = document.createElement("div");
  let Img = document.createElement("img");
  let CradBody = document.createElement("div");
  let Text = document.createElement("p");
  let Btns = document.createElement("div");
  let Download = document.createElement("a");
  let UserLink = document.createElement("a");
  //* -------- ----- Add Content in Project ----- -------- *//

  Img.src = yoimg;
  Download.href = yoimg;
  Download.target = "_blank";
  Download.download = "download";
  UserLink.href = yoContLink;
  UserLink.target = "_blank";
  let text = document.createTextNode(yotext);
  let download = document.createTextNode("تنزيل صورة");
  let userLink = document.createTextNode("رابط المنشور");
  //* -------- ----- Append Child ----- -------- */
  Text.appendChild(text);
  Download.appendChild(download);
  UserLink.appendChild(userLink);

  Main.appendChild(Row); //! Main => Root

  Row.appendChild(Col);
  Col.appendChild(Card);
  Card.appendChild(Img);
  Card.appendChild(CradBody);  
  CradBody.appendChild(Text);
  CradBody.appendChild(Btns);
  Btns.appendChild(Download);
  Btns.appendChild(UserLink);
  //* -------- ----- Add Clases in Project ----- -------- *//

  Row.className = "row";
  Col.className = "col-lg-4 p-1 col-md-6 col-12";
  Card.className = "card";
  Img.className = "card-img-top";
  CradBody.className = "card-body";
  Text.className = "card-text";
  Btns.className = "btns";
  Download.className = "btn m-1 btn-success";
  UserLink.className = "btn m-1 btn-primary";
  //! -------- ----- ----------------------- ----- -------- !//
}

element(
  Names.id_01.text,
  Names.id_01.Img,
  Names.id_01.contLink
);
element(
  Names.id_02.text,
  Names.id_02.Img,
  Names.id_02.contLink
);
element(
  Names.id_03.text,
  Names.id_03.Img,
  Names.id_03.contLink
);

function addLine(){
  var line = document.createElement('br')
}

// * ---------- ----- Start Run ----- ---------- * //
document.body.appendChild(Main);
