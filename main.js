
    let users = [
      {name:"Ali"},
      {name:"Ahmed"},
      {name:"Yousif"},
      {name:"Hamdan"}
    ];

    function showCards(){

      let container =
      document.getElementById("cardContainer");

      container.innerHTML = "";

      users.forEach((user,index)=>{

        container.innerHTML += `
        
        <div class="card">

          <div class="profile">
            👤
          </div>

          <h2>${user.name}</h2>

          <div class="btns">

            <button class="edit"
            onclick="editName(${index})">
              Edit
            </button>

            <button class="delete"
            onclick="deleteName(${index})">
              Delete
            </button>

          </div>

        </div>

        `;
      });
    }

    function addName(){

      let newName =
      prompt("Enter New Name");

      if(newName){

        users.push({
          name:newName
        });

        showCards();
      }
    }

    function deleteName(index){

      users.splice(index,1);

      showCards();
    }

    function editName(index){

      let updatedName =
      prompt(
        "Edit Name",
        users[index].name
      );

      if(updatedName){

        users[index].name =
        updatedName;

        showCards();
      }
    }

    showCards();