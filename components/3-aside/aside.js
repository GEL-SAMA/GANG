const users = {
  user1: {
    user: "جلجامش ساما",
    url: "https://www.facebook.com/KNG.gilgamesh/",
    img: "./assets/images/imgUsers/id1.jpg",
  },
  user2: {
    user: "جلجامش ساما",
    url: "https://www.facebook.com/KNG.gilgamesh/",
    img: "./assets/images/imgUsers/id1.jpg",
  },
  user3: {
    user: "جلجامش ساما",
    url: "https://www.facebook.com/KNG.gilgamesh/",
    img: "./assets/images/imgUsers/id1.jpg",
  },
  user4: {
    user: "جلجامش ساما",
    url: "https://www.facebook.com/KNG.gilgamesh/",
    img: "./assets/images/imgUsers/id1.jpg",
  },
  user5: {
    user: "جلجامش ساما",
    url: "https://www.facebook.com/KNG.gilgamesh/",
    img: "./assets/images/imgUsers/id1.jpg",
  },
  // user6: {
  //   user: "",
  //   url: "",
  //   img: "",
  // },
  // user7: {
  //   user: "",
  //   url: "",
  //   img: "",
  // },
  // user8: {
  //   user: "",
  //   url: "",
  //   img: "",
  // },
};

document.body.innerHTML += `

  <div class="birant-list">
      <div class="pirant-btn center">
        <button
          class="btn"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasWithBothOptions"
          aria-controls="offcanvasWithBothOptions"
        >
          قائمة الرتب
          <p>
            "اكتشف نظام الرتب المتكامل في ${paths[0]}. من المستجد إلى القائد كل رتبة لها مميزاتها ومسؤولياتها."
          </p>
        </button>
      </div>

      <div
        class="offcanvas offcanvas-start"
        data-bs-scroll="true"
        tabindex="-1"
        id="offcanvasWithBothOptions"
        aria-labelledby="offcanvasWithBothOptionsLabel"
      >
        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="offcanvasWithBothOptionsLabel">
            رتـٰب فـٰرق الامبـٰراطـٰورية /
          </h5>
          <button
          type="button"
          class="btn-close"
          🄵 • ❲ اميـرال ❳
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            ></button>
          </div>
        <div class="offcanvas-body">
          <ul>
            <li>
              <p>
                🄰 • ❲ القـائـد ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄱 • ❲ نـائـب¹ ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄲  • ❲ نـائـب² ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄳 • ❲ مسـتشار ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
          🄶 • ❲ عقيـد أول ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄷 • ❲ عقيـد ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄸 • ❲ مـلازم أول ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄹 • ❲ مـلازم ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄺 • ❲ فـارس - ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄻 • ❲ جنـدي ❳
              </p>
              <hr />
            </li>
            <li>
              <p>
                🄼 • ❲ مسـتجـد ❳
              </p>
              <hr>
            </li>
          </ul>
        </div>
      </div>

      <div class="pirant-btn center">
        <button
          class="btn"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasWithBothOption"
          aria-controls="offcanvasWithBothOption"
        >
          قائمة النخبة
          <p>
            "تعرف على قادتنا وأبطالنا المميزين. هؤلاء هم من شقوا طريقهم بالعمل والإخلاص ليصبحوا قدوة لكل عضو جديد."
          </p>
        </button>
      </div>

      <div
        class="offcanvas offcanvas-start"
        data-bs-scroll="true"
        tabindex="-1"
        id="offcanvasWithBothOption"
        aria-labelledby="offcanvasWithBothOptionsLabel"
      >
        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="offcanvasWithBothOptionsLabel">
            حسابات القادة والمؤسسين
          </h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div class="offcanvas-body">
          <ul>
            <li>
              <img src="${users.user1.img}" />
              <a title="زيارة الحساب" href="${users.user1.url}"
                >${users.user1.user}</a
              >
              <p title="الامبراطور">
                ♔ ❲ جلجامش / مسـؤول نظام 」❳ ♔
              </p>
              <hr>
            </li>
            <li>
              <img src="${users.user2.img}" />
              <a title="زيارة الحساب" href="${users.user2.url}"
                >${users.user2.user}</a
              >
              <p>
                ♔ ❲ مؤسـس 」❳ ♔
              </p>
              <hr>
            </li>
            <li>
              <img src="${users.user3.img}" />
              <a title="زيارة الحساب" href="${users.user3.url}"
                >${users.user3.user}</a
              >
              <p>
                ♔ ❲ مؤسـس 」❳ ♔
              </p>
              <hr>
            </li>
            <li>
              <img src="${users.user4.img}" />
              <a title="زيارة الحساب" href="${users.user4.url}"
                >${users.user4.user}</a
              >
              <p>
                ♔ ❲ مؤسـس 」❳ ♔
              </p>
              <hr>
            </li>
            <li>
              <img src="${users.user5.img}" />
              <a title="زيارة الحساب" href="${users.user5.url}"
                >${users.user5.user}</a
              >
              <p>
                ♔ ❲ مؤسـس 」❳ ♔
              </p>
              <hr>
            </li>
          </ul>
        </div>
      </div>

      <div class="pirant-btn center">
        <button
          class="btn"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasWithBothOptio"
          aria-controls="offcanvasWithBothOptio"
        >
          قائمة الفرق
          <p>
            "تعرف على تقسيمات ${paths[0]} وفرقنا المتخصصة. هنا حيث يجد كل محارب مكانه المناسب، وحيث تتشكل التحالفات وتُبنى الصداقات."
          </p>
        </button>
      </div>

      <div
        class="offcanvas offcanvas-start"
        data-bs-scroll="true"
        tabindex="-1"
        id="offcanvasWithBothOptio"
        aria-labelledby="offcanvasWithBothOptionsLabel"
      >
        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="offcanvasWithBothOptionsLabel">
            تضم جميع الأراضي والنقابات
          </h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            ></button>
          </div>
          <div class="offcanvas-body">
          <ul>
            <li>
              <p>
                امبراطورية جلجامش
              </p>
              <hr />
            </li>
            <li>
              <p>
                منظومة كامورا
              </p>
              <hr />
            </li>
            <li>
              <p>
                ديكتاتورية
              </p>
              <hr />
            </li>
            <li>
              <p>
                العنقاء
              </p>
              <hr />
            </li>
            <li>
              <p>
                المافيا
              </p>
              <hr />
            </li>
            <li>
              <p>
                ذئاب شمالية
              </p>
              <hr />
            </li>
                <li>
              <p>
                منظمة الاسد
              </p>
              <hr />
            </li>
              <li>
              <p>
                عصابة الجماجم
              </p>
              <hr />
            </li>
                <li>
              <p>
                عصابة تومان
              </p>
              <hr />
            </li>
          </ul>
        </div>
      </div>
    </div>

`;
