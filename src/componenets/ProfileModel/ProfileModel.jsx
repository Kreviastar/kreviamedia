import { Modal, useMantineTheme } from "@mantine/core";

function ProfileModel({ modalOpened, setModalOpened }) {
  const theme = useMantineTheme();

  return (
<Modal
opened={modalOpened}
onClose={() => setModalOpened(false)}
centered
size="lg"   // This replaces size="55%" because Mantine v6 no longer accepts % sizes
radius="md"
overlayProps={{
color:
theme.colorScheme === "dark"
? theme.colors.dark[9]
: theme.colors.gray[2],
opacity: 0.55,
blur: 3,
}}
>

      <form className="infoForm">
        <h3>Your info</h3>

        <div>
          <input
            type="text"
            className="infoInput"
            name="FirstName"
            placeholder="First Name"
          />

          <input
            type="text"
            className="infoInput"
            name="LastName"
            placeholder="Last Name"
          />
        </div>

        <div>
          <input
            type="text"
            className="infoInput"
            name="worksAT"
            placeholder="Works at"
          />
        </div>

        <div>
          <input
            type="text"
            className="infoInput"
            name="livesIN"
            placeholder="LIves in"
          />

          <input
            type="text"
            className="infoInput"
            name="Country"
            placeholder="Country"
          />
        </div>

        <div>
          <input
            type="text"
            className="infoInput"
            placeholder="RelationShip Status"
          />
        </div>


        <div>
            Profile Image 
            <input type="file" name='profileImg'/>
            Cover Image
            <input type="file" name="coverImg" />
        </div>

        <button className="button infoButton">Update</button>
      </form>
    </Modal>
  );
}

export default ProfileModel;