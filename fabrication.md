## PCB Fabrication
Key Settings for the PCB are as follows:
- Board Type: PCB
- Board Thickness: 1.6mm
- Board Finish: ENIG
- Gold Fingers: YES
- Bevel Edge: 45 deg

![PCB](images/fabrication/key_settings.jpg)

## PCB Assembly

Key Settings for the PCBA are as follows:
- Assembly Side: Bottom
- Cleaning: YES

![PCBA](images/fabrication/pcba_key_settings.jpg)

## BOM and Placement Files
The BOM and placement files are included in the `production` folder. The included parts in the BOM and placement files are only the surface mount parts. You will probably want to manually solder the through hole parts yourself.

The surface mount parts are only used for the LED functionality. The through hole parts are used for the logic analyzer interface.

![BOM](images/fabrication/bom.jpg)
Double check the BOM is correct. As of 2/08/2026 all the needed parts are in stock.


## Placement
Make sure LEDs and drivers are installed with the correct orientation.
> Note: JLCPCB shows the LEDs as sitting on top of the board. This is an error with their 3D file. The LEDs will be recessed into the board. The LEDs will not solder when upside down

![Placement](images/fabrication/placement.jpg)


## Cost
As of 2/08/2026 the cost of the PCB and PCBA is as follows (USD):
![Cost](images/fabrication/cost.jpg)

## Testing
To test a fully assembled OmniProbe solder the LED enable jumper. Next while NOT installed in the PDP-8e, inject 5V in header near fingers D.

The driver inputs will be floating and the LEDs will display random patterns. You can run you finger along the card edge and the LEDs should change.

![Testing](images/fabrication/testing.jpg)


## BOM List
The BOM list is included in the `production` folder, however it excludes the through hole parts. In addition you will need:
- 4x Right Angle 2.54mm 2 by 8 pin box header (Logic Analyzer Interface)
- 1x Straight 2.54mm 2 by 8 pin header (Jumper Block)
- 2x Right Angle 2.54mm 1 by 8 pin header (Logic Analyzer Jumpers)
- 12x 2.54mm jumpers
- 4x Right Angle 2.54mm 1 by 24 pin header (Omnibus Connector)
- 6x Straight 2.54mm 1 by 8 machined pin header (Resistor Packs)
- 6x 100 ohm Resistor Packs independent resistors (4608X-102-101LF)

Most parts are easily available on Aliexpress. The Resistor Packs can be hard to find. Make sure you get the independent resistors. If unsure, buy 4608X-102-101LF.

