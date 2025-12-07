gdjs.Untitled_32scene1Code = {};
gdjs.Untitled_32scene1Code.localVariables = [];
gdjs.Untitled_32scene1Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene1Code.GDlkjObjects1= [];
gdjs.Untitled_32scene1Code.GDlkjObjects2= [];


gdjs.Untitled_32scene1Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("lkj"), gdjs.Untitled_32scene1Code.GDlkjObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene1Code.GDlkjObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene1Code.GDlkjObjects1[i].play();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("lkj"), gdjs.Untitled_32scene1Code.GDlkjObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32scene1Code.GDlkjObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32scene1Code.GDlkjObjects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32scene1Code.GDlkjObjects1[k] = gdjs.Untitled_32scene1Code.GDlkjObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32scene1Code.GDlkjObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Untitled scene2");
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Untitled_32scene1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene1Code.GDlkjObjects1.length = 0;
gdjs.Untitled_32scene1Code.GDlkjObjects2.length = 0;

gdjs.Untitled_32scene1Code.eventsList0(runtimeScene);
gdjs.Untitled_32scene1Code.GDlkjObjects1.length = 0;
gdjs.Untitled_32scene1Code.GDlkjObjects2.length = 0;


return;

}

gdjs['Untitled_32scene1Code'] = gdjs.Untitled_32scene1Code;
