/*---------------------------------
This file contains all of the code for the Main Menu
----------------------------------*/

var startButton = new GameObject();
//startButton.img.src="images/mrt.jpg"
startButton.width=400;
startButton.hitBoxWidth=800
console.log(startButton.collisionPoints.right)


var menuBackground = new GameObject();
menuBackground.img.src = "images/Title.png"
menuBackground.width=canvas.width
menuBackground.height=canvas.height

gameStates[`menu`] =function(){

	//Makes the button clickable
	if(startButton.overlap(mouse))
	{
		if(mouse.pressed)
		{
			//Changes to the game state
			sounds.play('music', 0, true)
			gameStates.changeState(`level1`)
		}

		//Hover Effect Graffic
		//startButton.color = `yellow`
		startButton.img.src = "images/ButtonHover.png"
	}
	else
	{
		//Default Button Graphic
		//startButton.color = `red`
		startButton.img.src = "images/ButtonNormal.png"
	}
	
	menuBackground.drawStaticImage();
	startButton.drawStaticImage();
	//startButton.render()
}
	
	
