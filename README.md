# OmniProbe

OmniProbe is a basic debugging tool for the PDP-8e. Its main function is to provide a simple interface to connect up a logic analyzer to the PDP-8e's bus.
The OmniProbe also provides LEDs for each of the 96 signals that make up the Omnibus, allowing you to see the state of the bus in real time.

The OmniProbe provides up to 24 signals to the logic analyzer, 8 of which have fixed assignments, and 16 of which can be assigned to any of the 96 signals on the Omnibus.
Additionally, there is a connector along the top edge of the board that allows you to connect up the logic analyzer to the top edge of omnibus cards.

![Jumpers](images/jumpers.jpg)

## Compatibility
The OmniProbe is designed to be compatible with the PDP-8e Omnibus. It has not been tested or designed to be compatible with any other PDP-8 model. Use at your own risk. If building for the PDP-8/A I recommend using straight Box headers to connectors to ensure that you have clearance for the card to fit into the system.

Let me know if you have any issues with the design or have tested it with other PDP-8 models.

## Fabrication and Testing
See [fabrication](fabrication.md).

## License
A large portion of the OmniProbe design is based on the [UniProbe](https://retrocmp.com/tools/uniprobe) and [UniBone](https://retrocmp.com/projects/unibone) design by Jörg Hoppe. This included the some PCB footprints and general design. This design is released under the same license as the UniBone, which is the CERN Open Hardware Licence Version 2 - Permissive.

See the [LICENSE](LICENSE) file for more information.

## Installation and Usage
The OmniProbe is designed to be installed in a PDP-8e Omnibus card slot. I recommend making two boards, one populated with the LEDs and drivers. The second board should be populated with the connectors and the logic analyzer interface.

The board with the LEDs is best viewed when installed on an riser card, so that the LEDs are visible from the front of the PDP-8e. The second board can be installed in any Omnibus, where ever is convenient.

Fixed assignments are as follows: RUN, TS1, TS2, TS3, TS4, F, D, and E.


## Debugging Top Edge Fingers
Omnibus cards have a set of fingers along the top edge that are used to connect between cards. These fingers are not connected to the Omnibus, but they can be connected to the logic analyzer via the OmniProbe. The OmniProbe has a connector along the top edge to accommodate this. Note that half of the pins on the top edge connector can be connected to ground via a solder jumper. To avoid any issues, I recommend putting jumpers over the ground pins to prevent any accidental shorts.

![Top Edge Fingers](images/finger_connections.jpg)

I recommend building up a set of [H851 extension cables](https://github.com/Roland-Huisman/Digital_PDP8_debug_tool_for_H851_connections). They have two functions. First, they allow you to connect Omnibus cards together while one is install on a riser card. Second, they allow you to connect the OmniProbe by tapping the signals off from the ribbon cable.

![Top Edge Fingers Top](images/finger_connections_top.jpg)

## Images
![OmniProbe](images/front.jpg)

![LEDs In Action](images/leds.jpg)

### Logic Analyzer Connected
In the folder `SLogic_pod` you will find a PCB that will allow you to connect a SLogic logic analyzer with out needing to fuss with and cables.
![Logic Analyzer Connected](images/logic_analyser_connected.jpg)
