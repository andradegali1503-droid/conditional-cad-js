import "../style/index.css";

function render(variables = {}) {
  let cover = variables.includeCover
    ? `<div class="cover"><img src="${variables.background}" /></div>`
    : `<div class="cover"></div>`;

  const fullName = `${variables.name || ""} ${variables.lastName || ""}`.trim();

  const location =
    variables.city && variables.country
      ? `${variables.city}, ${variables.country}`
      : variables.city || variables.country || "";

  document.querySelector("#widget_content").innerHTML = `
    <div class="widget">

      ${cover}

      <img src="${variables.avatarURL}" class="photo" />

      <h1>${fullName}</h1>

      <h2>${variables.role || ""}</h2>

      <h3>${location}</h3>

      <ul class="${variables.socialMediaPosition || "position-right"}">

        ${
          variables.twitter
            ? `<li><a href="https://twitter.com/${variables.twitter}"><i class="fab fa-twitter"></i></a></li>`
            : ""
        }

        ${
          variables.github
            ? `<li><a href="https://github.com/${variables.github}"><i class="fab fa-github"></i></a></li>`
            : ""
        }

        ${
          variables.linkedin
            ? `<li><a href="https://linkedin.com/in/${variables.linkedin}"><i class="fab fa-linkedin"></i></a></li>`
            : ""
        }

        ${
          variables.instagram
            ? `<li><a href="https://instagram.com/${variables.instagram}"><i class="fab fa-instagram"></i></a></li>`
            : ""
        }

      </ul>

    </div>
  `;
}

window.onload = function() {
  window.variables = {
    includeCover: true,
    background: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da",
    avatarURL: "https://randomuser.me/api/portraits/women/42.jpg",
    socialMediaPosition: "position-right",

    twitter: null,
    github: null,
    linkedin: null,
    instagram: null,

    name: null,
    lastName: null,
    role: null,
    country: null,
    city: null
  };

  render(window.variables);

  document.querySelectorAll(".picker").forEach(elm => {
    elm.addEventListener("change", function(e) {
      const attribute = e.target.getAttribute("for");

      let values = {};
      values[attribute] =
        this.value === "" || this.value === "null"
          ? null
          : this.value === "true"
          ? true
          : this.value === "false"
          ? false
          : this.value;

      render(Object.assign(window.variables, values));
    });
  });
};
