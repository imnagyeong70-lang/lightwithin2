gdjs.Untitled_32scene9Code = {};
gdjs.Untitled_32scene9Code.localVariables = [];
gdjs.Untitled_32scene9Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene9Code.GDdhfhtObjects1= [];
gdjs.Untitled_32scene9Code.GDdhfhtObjects2= [];
gdjs.Untitled_32scene9Code.GDfhtlehObjects1= [];
gdjs.Untitled_32scene9Code.GDfhtlehObjects2= [];
gdjs.Untitled_32scene9Code.GDqlcdlqehObjects1= [];
gdjs.Untitled_32scene9Code.GDqlcdlqehObjects2= [];


gdjs.Untitled_32scene9Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dhfht"), gdjs.Untitled_32scene9Code.GDdhfhtObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene9Code.GDdhfhtObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene9Code.GDdhfhtObjects1[i].play();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene5", false);
}
}

}


};

gdjs.Untitled_32scene9Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene9Code.GDdhfhtObjects1.length = 0;
gdjs.Untitled_32scene9Code.GDdhfhtObjects2.length = 0;
gdjs.Untitled_32scene9Code.GDfhtlehObjects1.length = 0;
gdjs.Untitled_32scene9Code.GDfhtlehObjects2.length = 0;
gdjs.Untitled_32scene9Code.GDqlcdlqehObjects1.length = 0;
gdjs.Untitled_32scene9Code.GDqlcdlqehObjects2.length = 0;

gdjs.Untitled_32scene9Code.eventsList0(runtimeScene);
gdjs.Untitled_32scene9Code.GDdhfhtObjects1.length = 0;
gdjs.Untitled_32scene9Code.GDdhfhtObjects2.length = 0;
gdjs.Untitled_32scene9Code.GDfhtlehObjects1.length = 0;
gdjs.Untitled_32scene9Code.GDfhtlehObjects2.length = 0;
gdjs.Untitled_32scene9Code.GDqlcdlqehObjects1.length = 0;
gdjs.Untitled_32scene9Code.GDqlcdlqehObjects2.length = 0;


return;

}

gdjs['Untitled_32scene9Code'] = gdjs.Untitled_32scene9Code;
