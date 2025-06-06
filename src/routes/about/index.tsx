import Profile from "~/components/about/Profile";
import Portal from "~/components/Portal";
import "./index.css";
import { onMount, createSignal } from "solid-js"

export default function About() {

  const [count, setCount] = createSignal(0);

  onMount(() => {
    setCount(2);
  })

  return (
    <main>
      <Portal>
        <div class="flex justify-between ">
          <div class="w-2/3 p-10 border-r-4 border-(--background-primary)">
            <div class="bg-(--background-text-accent) rounded-3xl p-5 mr-10">
              <p class="text-8xl pb-10">Hiya!: </p>
              <p class="">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eu dictum nisi, maximus vestibulum mi. Integer magna magna, semper eu arcu sit amet, imperdiet vehicula erat. Vivamus risus augue, scelerisque a nisi nec, tempus viverra leo. Donec eget aliquam neque. Nam tincidunt magna justo, vitae vehicula diam suscipit a. Suspendisse placerat est quis ultricies convallis. Nulla sollicitudin posuere augue, et egestas lorem sodales sit amet. Integer faucibus luctus augue. Sed sit amet blandit risus, in semper arcu. Suspendisse potenti. Donec ac dictum urna. Vivamus vitae purus at erat consequat suscipit eget sit amet felis.
                <br />
                <br />
                Etiam pulvinar lobortis orci, at aliquet sapien maximus faucibus. Nulla fermentum condimentum lectus id congue. Morbi sed dapibus velit. Nulla ut mi tortor. Morbi imperdiet lectus ut massa vestibulum vehicula. Maecenas diam nisl, luctus vitae mi eget, sagittis malesuada ante. Duis ante quam, rhoncus sit amet rhoncus eu, ullamcorper vel elit. Morbi facilisis vestibulum eros ac consequat. Ut in cursus quam. Proin a erat ac ipsum vehicula suscipit id ut purus. Proin rutrum imperdiet purus, vel rhoncus dolor pretium at. Morbi metus ante, iaculis ac vehicula non, lacinia at velit. Sed sit amet felis semper, aliquam ipsum eget, semper massa. Duis aliquet arcu eu diam lobortis fermentum. Praesent ornare accumsan nulla vitae elementum. Curabitur vehicula ultrices velit, pharetra posuere nulla finibus ut.
                <br />
                <br />
                Suspendisse potenti. Nunc hendrerit arcu massa, sit amet porta ex ultricies sit amet. Integer sit amet tincidunt sem. Ut non dolor justo. Mauris tristique vel turpis sed vestibulum. Quisque ultricies nibh eget iaculis facilisis. Cras pharetra placerat purus et faucibus. Cras quis tellus nec leo venenatis mattis. Fusce lacinia nisi eget arcu porta, a bibendum ipsum pulvinar. Duis a ipsum sollicitudin, ullamcorper mi quis, sollicitudin dolor. Aliquam facilisis massa sed eros fringilla, ut euismod purus rutrum. Proin pellentesque eros blandit feugiat ornare. In pellentesque, quam quis consectetur bibendum, velit leo posuere mi, at suscipit tortor tortor id elit. Quisque a rutrum diam. Ut dolor purus, iaculis eu iaculis at, malesuada sit amet mi.
              </p>
            </div>
          </div>
          <div class="w-1/3 p-10 sticky top-100" >
            <Profile />
          </div>
        </div>
      </Portal>
    </main>
  );

}
